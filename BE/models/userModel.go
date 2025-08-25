package models

type User struct {
	Name           string `json:"name"`
	Staff_ID       string `json:"staff_id"`
	Staff_Password string `json:"staff_password"`
	Staff_Role     int    `json:"staff_role"`
}
