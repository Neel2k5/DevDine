package models

type BulkMenuUpdateRequest struct {
	AddList []Menu   `json:"addList"`
	DelList []string `json:"delList"`
}
type BulkEventUpdateRequest struct {
	AddList []Event  `json:"addList"`
	DelList []string `json:"delList"`
}
