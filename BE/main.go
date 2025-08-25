package main

import (
	"fmt"
	"log"
	"os"

	"github.com/Neel2k5/devdine/backend/controllers"
	"github.com/Neel2k5/devdine/backend/db"
	"github.com/Neel2k5/devdine/backend/middleware"
	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/joho/godotenv"
)

func main() {

	_ = godotenv.Load()
	// Env fetch
	PORT := os.Getenv("PORT")
	if PORT == "" {
		PORT = "3000"
		fmt.Println("PORT not specified in environment, using 3000!")
	}
	PGURI := os.Getenv("PG_URI")
	if PGURI == "" {
		log.Fatal("PG_URI environment variable not set!")
	}

	//DB instance
	dbConnection, dbContext := db.Connect()
	defer dbConnection.Close(dbContext)
	defer dbContext.Done()

	appInstance := fiber.New()
	appInstance.Use(cors.New(cors.Config{
		AllowOrigins:     "http://localhost:5173",
		AllowMethods:     "GET,POST,PUT,PATCH,DELETE,OPTIONS",
		AllowHeaders:     "Origin, Content-Type, Accept",
		AllowCredentials: true,
	}))
	api := appInstance.Group("/api")
	api.Get("/test/up", func(c *fiber.Ctx) error { return c.SendString("Server is up and running !") })
	//menu endpoints
	menuEndPoints := api.Group("/menu")
	menuEndPoints.Get("/all", func(c *fiber.Ctx) error {
		return controllers.HandleGETAllMenu(c, dbContext, dbConnection)
	})
	menuEndPoints.Get("/allDev", middleware.AuthMiddlewareAcessLevel1, func(c *fiber.Ctx) error {
		return controllers.HandleGETAllMenu(c, dbContext, dbConnection)
	})
	// menuEndPoints.Post("/new", middleware.AuthMiddlewareAcessLevel1, func(c *fiber.Ctx) error {
	// 	return controllers.CreateEventEntry(c, dbContext, dbConnection)
	// })
	// menuEndPoints.Delete("/del", middleware.AuthMiddlewareAcessLevel1, func(c *fiber.Ctx) error {
	// 	return controllers.DeleteMenuEntry(c, dbContext, dbConnection)
	// })
	menuEndPoints.Patch("/update", middleware.AuthMiddlewareAcessLevel1, func(c *fiber.Ctx) error {
		return controllers.UpdateMenuEntries(c, dbContext, dbConnection)
	})
	//event endpoints
	eventEndPoints := api.Group("/events")
	eventEndPoints.Get("/all", func(c *fiber.Ctx) error {
		return controllers.HandleGETAllEvents(c, dbContext, dbConnection)
	})
	// eventEndPoints.Post("/new", middleware.AuthMiddlewareAcessLevel1, func(c *fiber.Ctx) error {
	// 	return controllers.CreateEventEntry(c, dbContext, dbConnection)
	// })
	// eventEndPoints.Delete("/del", middleware.AuthMiddlewareAcessLevel1, func(c *fiber.Ctx) error {
	// 	return controllers.DeleteEventEntry(c, dbContext, dbConnection)
	// })
	eventEndPoints.Patch("/update", middleware.AuthMiddlewareAcessLevel1, func(c *fiber.Ctx) error {
		return controllers.UpdateEventEntries(c, dbContext, dbConnection)
	})
	//user endpoints
	userEndpoints := api.Group("/user")
	userEndpoints.Post("/login", func(c *fiber.Ctx) error {
		return controllers.UserLogin(c, dbContext, dbConnection)
	})
	//Needs a frontend
	userEndpoints.Post("/new", middleware.AuthMiddlewareAcessLevel2, func(c *fiber.Ctx) error {
		return controllers.CreateUser(c, dbContext, dbConnection)
	})
	appInstance.Listen(":" + PORT)
}
