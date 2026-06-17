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
            a.id AS animal_id,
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
            SUM(quantity_ltr) AS total_milk,
            ROUND(AVG(quantity_ltr), 2) AS average_milk
        FROM milk_records
        WHERE milk_date BETWEEN ? AND ?",
        [$from, $to]
    );

    json([
        'success' => true,
        'records' => $records,
        'summary' => $summary
    ]);
}

function expenseReport()
{
    verifyJWT();

    $from = $_GET['from'] ?? date('Y-01-01');
    $to   = $_GET['to'] ?? date('Y-m-d');

    $records = fetchAll(
        "SELECT
            DATE_FORMAT(expense_date, '%Y-%m') AS month,
            category,
            SUM(amount) AS total
        FROM expenses
        WHERE expense_date BETWEEN ? AND ?
        GROUP BY DATE_FORMAT(expense_date, '%Y-%m'), category
        ORDER BY month ASC",
        [$from, $to]
    );

    $summary = fetchOne(
        "SELECT
            SUM(amount) AS total_expense,
            COUNT(*) AS total_entries,
            ROUND(AVG(amount), 2) AS average_expense
        FROM expenses
        WHERE expense_date BETWEEN ? AND ?",
        [$from, $to]
    );

    json([
        'success' => true,
        'records' => $records,
        'summary' => $summary
    ]);
}