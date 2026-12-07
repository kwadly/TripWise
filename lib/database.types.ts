export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      expenses: {
        Row: {
          id: string
          trip_id: string
          amount: number
          category: string
          note: string | null
          spent_on: string
          created_at: string
        }
        Insert: {
          id?: string
          trip_id: string
          amount: number
          category: string
          note?: string | null
          spent_on?: string
          created_at?: string
        }
        Update: {
          id?: string
          trip_id?: string
          amount?: number
          category?: string
          note?: string | null
          spent_on?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      guide_places: {
        Row: {
          id: string
          guide_id: string
          position: number
          place_id: string | null
          name: string
          description: string
          category: string | null
          latitude: number | null
          longitude: number | null
          photo_url: string | null
        }
        Insert: {
          id?: string
          guide_id: string
          position?: number
          place_id?: string | null
          name: string
          description?: string
          category?: string | null
          latitude?: number | null
          longitude?: number | null
          photo_url?: string | null
        }
        Update: {
          id?: string
          guide_id?: string
          position?: number
          place_id?: string | null
          name?: string
          description?: string
          category?: string | null
          latitude?: number | null
          longitude?: number | null
          photo_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "guide_places_guide_id_fkey"
            columns: ["guide_id"]
            isOneToOne: false
            referencedRelation: "guides"
            referencedColumns: ["id"]
          },
        ]
      }
      guides: {
        Row: {
          id: string
          author_id: string | null
          trip_id: string | null
          title: string
          description: string
          destination: string
          cover_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          author_id?: string | null
          trip_id?: string | null
          title: string
          description?: string
          destination: string
          cover_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          author_id?: string | null
          trip_id?: string | null
          title?: string
          description?: string
          destination?: string
          cover_url?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guides_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guides_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      itinerary_items: {
        Row: {
          id: string
          trip_id: string
          day: string
          position: number
          created_at: string
          place_id: string
          name: string
          address: string | null
          category: string | null
          latitude: number
          longitude: number
          photo_url: string | null
          rating: number | null
        }
        Insert: {
          id?: string
          trip_id: string
          day: string
          position?: number
          created_at?: string
          place_id: string
          name: string
          address?: string | null
          category?: string | null
          latitude: number
          longitude: number
          photo_url?: string | null
          rating?: number | null
        }
        Update: {
          id?: string
          trip_id?: string
          day?: string
          position?: number
          created_at?: string
          place_id?: string
          name?: string
          address?: string | null
          category?: string | null
          latitude?: number
          longitude?: number
          photo_url?: string | null
          rating?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "itinerary_items_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          id: string
          full_name: string
          username: string | null
          avatar_url: string | null
          created_at: string
        }
        Insert: {
          id: string
          full_name?: string
          username?: string | null
          avatar_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          username?: string | null
          avatar_url?: string | null
          created_at?: string
        }
        Relationships: [
        ]
      }
      saved_places: {
        Row: {
          id: string
          user_id: string
          created_at: string
          place_id: string
          name: string
          address: string | null
          category: string | null
          latitude: number
          longitude: number
          photo_url: string | null
          rating: number | null
        }
        Insert: {
          id?: string
          user_id?: string
          created_at?: string
          place_id: string
          name: string
          address?: string | null
          category?: string | null
          latitude: number
          longitude: number
          photo_url?: string | null
          rating?: number | null
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          place_id?: string
          name?: string
          address?: string | null
          category?: string | null
          latitude?: number
          longitude?: number
          photo_url?: string | null
          rating?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "saved_places_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      trips: {
        Row: {
          id: string
          user_id: string
          destination: string
          latitude: number | null
          longitude: number | null
          start_date: string
          end_date: string
          budget: number | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string
          destination: string
          latitude?: number | null
          longitude?: number | null
          start_date: string
          end_date: string
          budget?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          destination?: string
          latitude?: number | null
          longitude?: number | null
          start_date?: string
          end_date?: string
          budget?: number | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "trips_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      visited_countries: {
        Row: {
          id: string
          user_id: string
          code: string
          name: string
          latitude: number
          longitude: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string
          code: string
          name: string
          latitude: number
          longitude: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          code?: string
          name?: string
          latitude?: number
          longitude?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "visited_countries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Row<T extends keyof Database["public"]["Tables"]> = Database["public"]["Tables"][T]["Row"]
