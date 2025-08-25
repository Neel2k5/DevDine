package db

import (
	"context"
	"log"
	"os"

	"github.com/jackc/pgx/v5"
)

func Connect() (*pgx.Conn, context.Context) {
	ctx := context.Background()
	PGURI := os.Getenv("PG_URI")
	if PGURI == "" {
		log.Fatal("PG_URI not set in env")
	}

	conn, err := pgx.Connect(ctx, PGURI)
	if err != nil {
		log.Fatal("Failed to connect to Postgres:", err)
	}

	return conn, ctx
}
