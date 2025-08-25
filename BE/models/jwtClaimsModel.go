package models

import "github.com/golang-jwt/jwt/v5"

type Claims struct {
	StaffID string `json:"staff_id"`
	Role    int    `json:"role"`
	jwt.RegisteredClaims
}
