package middleware

import (
	"fmt"
	"net/http"
	"os"

	"github.com/Neel2k5/devdine/backend/models"
	"github.com/gofiber/fiber/v2"
	"github.com/golang-jwt/jwt/v5"
)

var jwtKey = []byte(os.Getenv("JWT_SECRET"))

func AuthMiddlewareAcessLevel1(c *fiber.Ctx) error {
	if len(os.Getenv("JWT_SECRET")) == 0 {
		fmt.Println("JWT_SECRET env not found")
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	tokenStr := c.Cookies("auth")
	if tokenStr == "" {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"error": "Missing auth cookie",
		})
	}

	claims := &models.Claims{}
	token, err := jwt.ParseWithClaims(tokenStr, claims, func(token *jwt.Token) (interface{}, error) {
		return jwtKey, nil
	})
	if err != nil || !token.Valid {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"error": "Invalid or expired token",
		})
	}

	if claims.Role != 1 && claims.Role != 2 {
		return c.Status(fiber.StatusForbidden).JSON(fiber.Map{
			"error": "Access denied",
		})
	}
	c.Locals("user", claims)

	return c.Next()
}
func AuthMiddlewareAcessLevel2(c *fiber.Ctx) error {
	if len(os.Getenv("JWT_SECRET")) == 0 {
		fmt.Println("JWT_SECRET env not found")
		return c.Status(http.StatusInternalServerError).JSON(fiber.Map{
			"error": "Internal Server Error",
		})
	}
	tokenStr := c.Cookies("auth")
	if tokenStr == "" {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"error": "Missing auth cookie",
		})
	}

	claims := &models.Claims{}
	token, err := jwt.ParseWithClaims(tokenStr, claims, func(token *jwt.Token) (interface{}, error) {
		return jwtKey, nil
	})
	if err != nil || !token.Valid {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"error": "Invalid or expired token",
		})
	}

	if claims.Role != 2 {
		return c.Status(fiber.StatusForbidden).JSON(fiber.Map{
			"error": "Access denied",
		})
	}
	c.Locals("user", claims)

	return c.Next()
}
