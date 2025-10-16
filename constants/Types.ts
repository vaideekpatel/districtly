export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      bookings: {
        Row: {
          booking_time: string;
          id: string;
          seats: string[];
          showtime_id: string;
          user_id: string;
        };
        Insert: {
          booking_time?: string;
          id?: string;
          seats: string[];
          showtime_id: string;
          user_id: string;
        };
        Update: {
          booking_time?: string;
          id?: string;
          seats?: string[];
          showtime_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "bookings_showtime_id_fkey";
            columns: ["showtime_id"];
            referencedRelation: "showtimes";
            referencedColumns: ["id"];
          }
        ];
      };
      movies: {
        Row: {
          is_coming_soon: any;
          genres: string[] | null;
          id: string;
          poster_url: string;
          rating: number | null;
          release_date: string | null;
          synopsis: string | null;
          title: string;
        };
        Insert: {
          genres?: string[] | null;
          id?: string;
          poster_url: string;
          rating?: number | null;
          release_date?: string | null;
          synopsis?: string | null;
          title: string;
        };
        Update: {
          genres?: string[] | null;
          id?: string;
          poster_url?: string;
          rating?: number | null;
          release_date?: string | null;
          synopsis?: string | null;
          title?: string;
        };
        Relationships: [];
      };
      showtimes: {
        Row: {
          movies: any;
          id: string;
          movie_id: string;
          show_time: string;
          total_seats: number;
        };
        Insert: {
          id?: string;
          movie_id: string;
          show_time: string;
          total_seats?: number;
        };
        Update: {
          id?: string;
          movie_id?: string;
          show_time?: string;
          total_seats?: number;
        };
        Relationships: [
          {
            foreignKeyName: "showtimes_movie_id_fkey";
            columns: ["movie_id"];
            referencedRelation: "movies";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}

// Helper types for easier data handling
export type Movie = Database["public"]["Tables"]["movies"]["Row"];
export type Showtime = Database["public"]["Tables"]["showtimes"]["Row"];
export type Booking = Database["public"]["Tables"]["bookings"]["Row"];

// New type for our tickets screen, representing a booking with nested details
export type BookingWithDetails = Booking & {
  showtimes: Showtime & {
    movies: Movie;
  };
};
