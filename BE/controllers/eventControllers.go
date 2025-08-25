package controllers

import (
	"context"
	"fmt"
	"net/http"
	"strconv"

	"github.com/Neel2k5/devdine/backend/models"
	"github.com/gofiber/fiber/v2"
	"github.com/jackc/pgx/v5"
)

func HandleGETAllEvents(c *fiber.Ctx, ctx context.Context, conn *pgx.Conn) error {

	pageStr := c.Query("page", "1")
	limitStr := c.Query("limit", "15")

	page, err := strconv.Atoi(pageStr)
	if err != nil || page < 1 {
		page = 1
	}
	limit, err := strconv.Atoi(limitStr)
	if err != nil || limit < 1 {
		limit = 15
	}

	offset := (page - 1) * limit

	query := "SELECT name, timespan, description FROM events ORDER BY id LIMIT $1 OFFSET $2;"
	rows, err := conn.Query(ctx, query, limit, offset)
	if err != nil {
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	defer rows.Close()

	var data []models.Event
	for rows.Next() {
		var item models.Event
		if err := rows.Scan(&item.Name, &item.Timeslot, &item.Description); err != nil {
			return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
				"error": "Error scanning data",
			})
		}
		data = append(data, item)
	}

	if len(data) == 0 {
		return c.Status(http.StatusNotFound).JSON(fiber.Map{
			"error": "Not found",
		})
	}

	return c.Status(http.StatusOK).JSON(fiber.Map{
		"page":  page,
		"limit": limit,
		"data":  data,
	})
}

func CreateEventEntry(c *fiber.Ctx, ctx context.Context, conn *pgx.Conn) error {
	var data models.Event
	err := c.BodyParser(&data)
	if err != nil {
		return c.Status(http.StatusBadRequest).JSON(fiber.Map{
			"error": "Error parsing body",
		})
	}
	query := "INSERT INTO events(name,timespan,description) VALUES ($1,$2,$3);"
	_, err = conn.Exec(ctx, query, data.Name, data.Timeslot, data.Description)
	if err != nil {
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	return c.Status(http.StatusOK).JSON(fiber.Map{
		"message": "Sucessfully inserted new event",
	})
}

// takes name
func DeleteEventEntry(c *fiber.Ctx, ctx context.Context, conn *pgx.Conn) error {
	var data models.Event
	err := c.BodyParser(&data)
	if err != nil {
		return c.Status(http.StatusBadRequest).JSON(fiber.Map{
			"error": "Error parsing body",
		})
	}
	query := "DELETE FROM events WHERE name=$1;"
	_, err = conn.Exec(ctx, query, data.Name)
	if err != nil {
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	return c.Status(http.StatusOK).JSON(fiber.Map{
		"message": "Sucessfully deleted event",
	})
}

func UpdateEventEntries(c *fiber.Ctx, ctx context.Context, conn *pgx.Conn) error {

	var req models.BulkEventUpdateRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(http.StatusBadRequest).JSON(fiber.Map{
			"error": "Error parsing body",
		})
	}

	tx, err := conn.Begin(ctx)
	if err != nil {
		fmt.Println(err)
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Failed to start transaction",
		})
	}
	defer tx.Rollback(ctx)

	if len(req.DelList) > 0 {
		for _, name := range req.DelList {
			_, err := tx.Exec(ctx, "DELETE FROM events WHERE name=$1;", name)
			if err != nil {
				fmt.Println(err)
				return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
					"error": "Failed to delete menu item",
				})
			}
		}
	}
	if len(req.AddList) > 0 {
		for _, item := range req.AddList {
			_, err := tx.Exec(ctx,
				"INSERT INTO events(name,timespan,description) VALUES ($1,$2,$3);",
				item.Name, item.Timeslot, item.Description,
			)
			if err != nil {
				return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
					"error": "Failed to insert menu item",
				})
			}
		}
	}
	if err := tx.Commit(ctx); err != nil {
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Failed to commit transaction",
		})
	}

	return c.Status(http.StatusOK).JSON(fiber.Map{
		"message": "Menu successfully updated",
	})
}
