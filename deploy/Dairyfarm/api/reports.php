<?php
require_once __DIR__ . '/../middleware/jwt.php';
 
function milkReport()
{
    verifyJWT();
 
    $from = $_GET['from'] ?? date('Y-m-01');
    $to   = $_GET['to'] ?? date('Y-m-d');
 
    $records = fetchAll(
 
        "SELECT
 
            mr.milk_date,
 
            a.name,
 
            a.tag_number,
 
            a.breed,
 
            SUM(mr.quantity_ltr) AS total,
 
            SUM(
                CASE
                    WHEN mr.time_of_day = 'Morning'
                    THEN mr.quantity_ltr
                    ELSE 0
                END
            ) AS morning,
 
            SUM(
                CASE
                    WHEN mr.time_of_day = 'Evening'
                    THEN mr.quantity_ltr
                    ELSE 0
                END
            ) AS evening
 
        FROM milk_records mr
 
        INNER JOIN animals a
            ON mr.animal_id = a.id
 
        WHERE mr.milk_date BETWEEN ? AND ?
 
        GROUP BY
            mr.milk_date,
            a.id,
            a.name,
            a.tag_number,
            a.breed
 
        ORDER BY mr.milk_date ASC",
 
        [$from, $to]
    );
 
    $summary = fetchOne(
 
        "SELECT
 
            COUNT(DISTINCT milk_date) AS days,
 
            COUNT(DISTINCT animal_id) AS animals,
 
            IFNULL(SUM(quantity_ltr),0) AS total,
 
            IFNULL(
                ROUND(
                    SUM(quantity_ltr) /
                    NULLIF(COUNT(DISTINCT milk_date),0),
                    2
                ),
                0
            ) AS daily_avg
 
        FROM milk_records
 
        WHERE milk_date BETWEEN ? AND ?",
 
        [$from, $to]
    );
 
    json([
        'records' => $records,
        'summary' => $summary
    ]);
}
 
function expenseReport() {
    verifyJWT();
    $from = $_GET['from'] ?? date('Y-01-01');
    $to = $_GET['to'] ?? date('Y-m-d');
   
    $records = fetchAll(
        "SELECT DATE_FORMAT(expense_date, '%Y-%m') as month, category, SUM(amount) as total
         FROM expenses WHERE expense_date BETWEEN ? AND ?
         GROUP BY month, category ORDER BY month ASC",
        [$from, $to]
    );
   
    $summary = fetchOne(
        "SELECT SUM(amount) as total, COUNT(*) as entries, AVG(amount) as avg_expense
         FROM expenses WHERE expense_date BETWEEN ? AND ?",
        [$from, $to]
    );
   
    json(['records' => $records, 'summary' => $summary]);
}
 
 