export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1";
  };
  public: {
    Tables: {
      blogs: {
        Row: {
          author_id: string;
          content: string;
          created_at: string;
          id: string;
          read_time: number | null;
          slug: string;
          title: string;
          type: string | null;
          updated_at: string;
        };
        Insert: {
          author_id: string;
          content: string;
          created_at?: string;
          id?: string;
          read_time?: number | null;
          slug: string;
          title: string;
          type?: string | null;
          updated_at?: string;
        };
        Update: {
          author_id?: string;
          content?: string;
          created_at?: string;
          id?: string;
          read_time?: number | null;
          slug?: string;
          title?: string;
          type?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "blogs_author_id_fkey";
            columns: ["author_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      departments: {
        Row: {
          created_at: string | null;
          id: string;
          image_url: string;
          name: string;
          slug: string;
        };
        Insert: {
          created_at?: string | null;
          id?: string;
          image_url: string;
          name: string;
          slug: string;
        };
        Update: {
          created_at?: string | null;
          id?: string;
          image_url?: string;
          name?: string;
          slug?: string;
        };
        Relationships: [];
      };
      feedback_submissions: {
        Row: {
          created_at: string;
          email: string | null;
          id: string;
          message: string;
          name: string | null;
          page_path: string | null;
          source: string | null;
          user_agent: string | null;
          user_id: string | null;
        };
        Insert: {
          created_at?: string;
          email?: string | null;
          id?: string;
          message: string;
          name?: string | null;
          page_path?: string | null;
          source?: string | null;
          user_agent?: string | null;
          user_id?: string | null;
        };
        Update: {
          created_at?: string;
          email?: string | null;
          id?: string;
          message?: string;
          name?: string | null;
          page_path?: string | null;
          source?: string | null;
          user_agent?: string | null;
          user_id?: string | null;
        };
        Relationships: [];
      };
      ig_reels: {
        Row: {
          created_at: string;
          id: string;
          job_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          job_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          job_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "ig_reels_job_id_fkey";
            columns: ["job_id"];
            isOneToOne: false;
            referencedRelation: "jobs";
            referencedColumns: ["id"];
          },
        ];
      };
      jobs: {
        Row: {
          advertisement_url: Json;
          application_fee: number;
          apply_url: Json;
          category: string;
          created_at: string;
          department_id: string;
          description: string;
          id: string;
          is_active: boolean;
          keywords: string[];
          last_date: string;
          min_qualification: string;
          min_qualification_rank: number;
          overview: string;
          salary_max: number | null;
          salary_min: number | null;
          slug: string;
          source_website: string;
          state: string;
          sub_category: string;
          title: string;
        };
        Insert: {
          advertisement_url?: Json;
          application_fee: number;
          apply_url: Json;
          category: string;
          created_at?: string;
          department_id: string;
          description: string;
          id?: string;
          is_active?: boolean;
          keywords: string[];
          last_date: string;
          min_qualification: string;
          min_qualification_rank: number;
          overview: string;
          salary_max?: number | null;
          salary_min?: number | null;
          slug: string;
          source_website: string;
          state: string;
          sub_category: string;
          title: string;
        };
        Update: {
          advertisement_url?: Json;
          application_fee?: number;
          apply_url?: Json;
          category?: string;
          created_at?: string;
          department_id?: string;
          description?: string;
          id?: string;
          is_active?: boolean;
          keywords?: string[];
          last_date?: string;
          min_qualification?: string;
          min_qualification_rank?: number;
          overview?: string;
          salary_max?: number | null;
          salary_min?: number | null;
          slug?: string;
          source_website?: string;
          state?: string;
          sub_category?: string;
          title?: string;
        };
        Relationships: [
          {
            foreignKeyName: "jobs_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
        ];
      };
      jobs_archive: {
        Row: {
          advertisement_url: Json;
          application_fee: number;
          apply_url: Json;
          category: string;
          created_at: string;
          department_id: string;
          description: string;
          id: string;
          is_active: boolean;
          keywords: string[];
          last_date: string;
          min_qualification: string;
          min_qualification_rank: number | null;
          overview: string;
          salary_max: number | null;
          salary_min: number | null;
          slug: string;
          source_website: string;
          state: string;
          sub_category: string;
          title: string;
        };
        Insert: {
          advertisement_url?: Json;
          application_fee: number;
          apply_url: Json;
          category: string;
          created_at?: string;
          department_id: string;
          description: string;
          id?: string;
          is_active?: boolean;
          keywords: string[];
          last_date: string;
          min_qualification: string;
          min_qualification_rank?: number | null;
          overview: string;
          salary_max?: number | null;
          salary_min?: number | null;
          slug: string;
          source_website: string;
          state: string;
          sub_category: string;
          title: string;
        };
        Update: {
          advertisement_url?: Json;
          application_fee?: number;
          apply_url?: Json;
          category?: string;
          created_at?: string;
          department_id?: string;
          description?: string;
          id?: string;
          is_active?: boolean;
          keywords?: string[];
          last_date?: string;
          min_qualification?: string;
          min_qualification_rank?: number | null;
          overview?: string;
          salary_max?: number | null;
          salary_min?: number | null;
          slug?: string;
          source_website?: string;
          state?: string;
          sub_category?: string;
          title?: string;
        };
        Relationships: [];
      };
      notifications: {
        Row: {
          created_at: string | null;
          id: string;
          is_read: boolean | null;
          job_id: string | null;
          message: string | null;
          metadata: Json | null;
          title: string | null;
          type: string;
          user_id: string | null;
        };
        Insert: {
          created_at?: string | null;
          id?: string;
          is_read?: boolean | null;
          job_id?: string | null;
          message?: string | null;
          metadata?: Json | null;
          title?: string | null;
          type: string;
          user_id?: string | null;
        };
        Update: {
          created_at?: string | null;
          id?: string;
          is_read?: boolean | null;
          job_id?: string | null;
          message?: string | null;
          metadata?: Json | null;
          title?: string | null;
          type?: string;
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "notifications_job_id_fkey";
            columns: ["job_id"];
            isOneToOne: false;
            referencedRelation: "jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "notifications_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          created_at: string;
          email: string;
          id: string;
          name: string | null;
          role: string;
          state_id: number | null;
          updated_at: string;
        };
        Insert: {
          avatar_url?: string | null;
          created_at?: string;
          email: string;
          id: string;
          name?: string | null;
          role?: string;
          state_id?: number | null;
          updated_at?: string;
        };
        Update: {
          avatar_url?: string | null;
          created_at?: string;
          email?: string;
          id?: string;
          name?: string | null;
          role?: string;
          state_id?: number | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_state_id_fkey";
            columns: ["state_id"];
            isOneToOne: false;
            referencedRelation: "states";
            referencedColumns: ["id"];
          },
        ];
      };
      saved_jobs: {
        Row: {
          job_id: string;
          saved_at: string;
          user_id: string;
        };
        Insert: {
          job_id: string;
          saved_at?: string;
          user_id: string;
        };
        Update: {
          job_id?: string;
          saved_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "saved_jobs_job_id_fkey";
            columns: ["job_id"];
            isOneToOne: false;
            referencedRelation: "jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "saved_jobs_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      states: {
        Row: {
          created_at: string | null;
          id: number;
          name: string;
          slug: string;
        };
        Insert: {
          created_at?: string | null;
          id?: number;
          name: string;
          slug: string;
        };
        Update: {
          created_at?: string | null;
          id?: number;
          name?: string;
          slug?: string;
        };
        Relationships: [];
      };
      user_preferences: {
        Row: {
          alert_frequency: string;
          categories: string[];
          created_at: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          alert_frequency?: string;
          categories?: string[];
          created_at?: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          alert_frequency?: string;
          categories?: string[];
          created_at?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "user_preferences_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: true;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      cleanup_old_jobs: { Args: never; Returns: undefined };
      cleanup_old_notifications: { Args: never; Returns: undefined };
      get_expiring_saved_jobs: {
        Args: never;
        Returns: {
          days_left: number;
          email: string;
          job_id: string;
          last_date: string;
          slug: string;
          title: string;
          user_id: string;
        }[];
      };
      latest_job_per_state: {
        Args: never;
        Returns: {
          latest: string;
          state: string;
        }[];
      };
      unaccent: { Args: { "": string }; Returns: string };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
export * from "./types/supabase";
