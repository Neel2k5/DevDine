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

func HandleGETAllMenu(c *fiber.Ctx, ctx context.Context, conn *pgx.Conn) error {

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

	query := "SELECT name, price, description FROM menu ORDER BY id LIMIT $1 OFFSET $2;"
	rows, err := conn.Query(ctx, query, limit, offset)
	if err != nil {
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	defer rows.Close()

	var data []models.Menu
	for rows.Next() {
		var item models.Menu
		if err := rows.Scan(&item.Name, &item.Price, &item.Description); err != nil {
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
func HandleGETAllMenuNoLimit(c *fiber.Ctx, ctx context.Context, conn *pgx.Conn) error {

	query := "SELECT name, price, description FROM menu ORDER BY id ;"
	rows, err := conn.Query(ctx, query)
	if err != nil {
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	defer rows.Close()

	var data []models.Menu
	for rows.Next() {
		var item models.Menu
		if err := rows.Scan(&item.Name, &item.Price, &item.Description); err != nil {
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

	return c.Status(http.StatusOK).JSON(fiber.Map{})
}

func CreateMenuEntry(c *fiber.Ctx, ctx context.Context, conn *pgx.Conn) error {
	var data models.Menu
	err := c.BodyParser(&data)
	if err != nil {
		return c.Status(http.StatusBadRequest).JSON(fiber.Map{
			"error": "Error parsing body",
		})
	}
	query := "INSERT INTO menu(name,price,description) VALUES ($1,$2,$3);"
	_, err = conn.Exec(ctx, query, data.Name, data.Price, data.Description)
	if err != nil {
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	return c.Status(http.StatusOK).JSON(fiber.Map{
		"message": "Sucessfully inserted new item into menu",
	})
}

// takes name
func DeleteMenuEntry(c *fiber.Ctx, ctx context.Context, conn *pgx.Conn) error {
	var data models.Menu
	err := c.BodyParser(&data)
	if err != nil {
		return c.Status(http.StatusBadRequest).JSON(fiber.Map{
			"error": "Error parsing body",
		})
	}
	query := "DELETE FROM menu WHERE name=$1;"
	_, err = conn.Exec(ctx, query, data.Name)
	if err != nil {
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	return c.Status(http.StatusOK).JSON(fiber.Map{
		"message": "Sucessfully deleted item from menu",
	})
}

// Bulk transaction
func UpdateMenuEntries(c *fiber.Ctx, ctx context.Context, conn *pgx.Conn) error {

	var req models.BulkMenuUpdateRequest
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
			_, err := tx.Exec(ctx, "DELETE FROM menu WHERE name=$1;", name)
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
				"INSERT INTO menu(name,price,description) VALUES ($1,$2,$3);",
				item.Name, item.Price, item.Description,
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
