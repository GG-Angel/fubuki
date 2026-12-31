package main

import (
	"fmt"
	"net/http"
	"time"
)

// Server wraps the standard library server with sane timeouts.
type Server struct {
	Addr    string
	Timeout time.Duration
}

func (s *Server) Run(handler http.Handler) error {
	srv := &http.Server{Addr: s.Addr, Handler: handler, ReadTimeout: s.Timeout}
	fmt.Printf("listening on %s\n", s.Addr)
	return srv.ListenAndServe()
}

func main() {
	s := Server{Addr: ":8080", Timeout: 5 * time.Second}
	if err := s.Run(http.NotFoundHandler()); err != nil {
		panic(err)
	}
}
