package controllers

import (
	"context"
	"fmt"
	"net/http"
	"os"
	"time"

	"github.com/Neel2k5/devdine/backend/models"
	"github.com/gofiber/fiber/v2"
	"github.com/golang-jwt/jwt/v5"
	"github.com/jackc/pgx/v5"
	"golang.org/x/crypto/bcrypt"
)

var jwtKey = []byte(os.Getenv("JWT_SECRET"))

func UserLogin(c *fiber.Ctx, ctx context.Context, conn *pgx.Conn) error {

	if len(os.Getenv("JWT_SECRET")) == 0 {
		fmt.Println("JWT_SECRET env not found")
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	var data models.User
	err := c.BodyParser(&data)
	if err != nil {
		return c.Status(http.StatusBadRequest).JSON(fiber.Map{
			"error": "Error parsing body",
		})
	}
	if data.Staff_ID == "" || data.Staff_Password == "" {
		return c.Status(http.StatusBadRequest).JSON(fiber.Map{
			"error": "Missing credentials",
		})
	}

	query := "SELECT staff_password,role FROM staff WHERE staff_id=$1;"
	rows, err := conn.Query(ctx, query, data.Staff_ID)
	if err != nil {
		fmt.Println(err)
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	defer rows.Close()
	var db_pass string
	var role int
	exists := false
	for rows.Next() {
		if err := rows.Scan(&db_pass, &role); err != nil {
			return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to read user record",
			})
		}
		exists = true
	}
	if !exists {
		return c.Status(http.StatusNotFound).JSON(fiber.Map{
			"error": "User does not exist",
		})
	}

	err = bcrypt.CompareHashAndPassword([]byte(db_pass), []byte(data.Staff_Password))
	if err != nil {
		return c.Status(http.StatusUnauthorized).JSON(fiber.Map{
			"error": "Password is incorrect",
		})
	} else {
		expTime := time.Now().Add(3 * time.Hour)
		claims := &models.Claims{StaffID: data.Staff_ID, Role: role, RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(expTime),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
		}}
		jwtToken := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
		strToken, err := jwtToken.SignedString(jwtKey)
		if err != nil {
			return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
				"error": "Internal Server Error",
			})

		}
		c.Cookie(&fiber.Cookie{
			Name:    "auth",
			Value:   strToken,
			Expires: expTime,
		})
		return c.Status(http.StatusOK).JSON(fiber.Map{
			"message": "logged in",
		})
	}
}

func CreateUser(c *fiber.Ctx, ctx context.Context, conn *pgx.Conn) error {
	var data models.User
	err := c.BodyParser(&data)
	fmt.Println(data)
	if err != nil {
		return c.Status(http.StatusBadRequest).JSON(fiber.Map{
			"error": "Error parsing body",
		})
	}

	query := "SELECT staff_id FROM staff WHERE staff_id=$1;"
	rows, err := conn.Query(ctx, query, data.Staff_ID)
	if err != nil {
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	defer rows.Close()

	exists := false
	for rows.Next() {
		exists = true
	}
	if exists {
		return c.Status(http.StatusNotFound).JSON(fiber.Map{
			"error": "User already exists",
		})
	}

	hashedStaffPassword, err := bcrypt.GenerateFromPassword([]byte(data.Staff_Password), bcrypt.DefaultCost)
	if err != nil {
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	query = "INSERT INTO staff(staff_name,staff_id,staff_password,role) VALUES ($1,$2,$3,$4);"
	_, err = conn.Exec(ctx, query, data.Name, data.Staff_ID, hashedStaffPassword, data.Staff_Role)
	if err != nil {
		fmt.Println(err)
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error2",
		})
	}
	return c.Status(http.StatusOK).JSON(fiber.Map{
		"message": "Sucessfully created user",
	})
}
