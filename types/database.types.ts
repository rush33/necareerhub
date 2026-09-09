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
    PostgrestVersion: "14.5";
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
      job_eligibility_criteria: {
        Row: {
          created_at: string;
          degree_id: number | null;
          exp_years_required: number;
          functional_area_id: number | null;
          group_id: number;
          id: string;
          job_id: string;
          qualification_level_id: number;
          required_certification_ids: number[];
          role_name: string | null;
          specialization_id: number | null;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          degree_id?: number | null;
          exp_years_required?: number;
          functional_area_id?: number | null;
          group_id: number;
          id?: string;
          job_id: string;
          qualification_level_id: number;
          required_certification_ids?: number[];
          role_name?: string | null;
          specialization_id?: number | null;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          degree_id?: number | null;
          exp_years_required?: number;
          functional_area_id?: number | null;
          group_id?: number;
          id?: string;
          job_id?: string;
          qualification_level_id?: number;
          required_certification_ids?: number[];
          role_name?: string | null;
          specialization_id?: number | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "job_eligibility_criteria_degree_id_fkey";
            columns: ["degree_id"];
            isOneToOne: false;
            referencedRelation: "master_degrees";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "job_eligibility_criteria_functional_area_id_fkey";
            columns: ["functional_area_id"];
            isOneToOne: false;
            referencedRelation: "master_functional_areas";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "job_eligibility_criteria_job_id_fkey";
            columns: ["job_id"];
            isOneToOne: false;
            referencedRelation: "jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "job_eligibility_criteria_qualification_level_id_fkey";
            columns: ["qualification_level_id"];
            isOneToOne: false;
            referencedRelation: "master_qualification_levels";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "job_eligibility_criteria_specialization_id_fkey";
            columns: ["specialization_id"];
            isOneToOne: false;
            referencedRelation: "master_specializations";
            referencedColumns: ["id"];
          },
        ];
      };
      jobs: {
        Row: {
          advertisement_url: Json;
          age_max_gen: number | null;
          age_min: number | null;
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
          min_qualification: string | null;
          min_qualification_rank: number | null;
          overview: string;
          salary_max: number | null;
          salary_min: number | null;
          sector_id: number | null;
          slug: string;
          source_website: string;
          state: string | null;
          state_id: number | null;
          sub_category: string | null;
          title: string;
        };
        Insert: {
          advertisement_url?: Json;
          age_max_gen?: number | null;
          age_min?: number | null;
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
          min_qualification?: string | null;
          min_qualification_rank?: number | null;
          overview: string;
          salary_max?: number | null;
          salary_min?: number | null;
          sector_id?: number | null;
          slug: string;
          source_website: string;
          state?: string | null;
          state_id?: number | null;
          sub_category?: string | null;
          title: string;
        };
        Update: {
          advertisement_url?: Json;
          age_max_gen?: number | null;
          age_min?: number | null;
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
          min_qualification?: string | null;
          min_qualification_rank?: number | null;
          overview?: string;
          salary_max?: number | null;
          salary_min?: number | null;
          sector_id?: number | null;
          slug?: string;
          source_website?: string;
          state?: string | null;
          state_id?: number | null;
          sub_category?: string | null;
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
          {
            foreignKeyName: "jobs_sector_id_fkey";
            columns: ["sector_id"];
            isOneToOne: false;
            referencedRelation: "master_sectors";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "jobs_state_id_fkey";
            columns: ["state_id"];
            isOneToOne: false;
            referencedRelation: "states";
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
      master_category_reservations: {
        Row: {
          id: number;
          name: string;
          relaxation_years: number;
        };
        Insert: {
          id: number;
          name: string;
          relaxation_years?: number;
        };
        Update: {
          id?: number;
          name?: string;
          relaxation_years?: number;
        };
        Relationships: [];
      };
      master_certifications: {
        Row: {
          id: number;
          name: string;
        };
        Insert: {
          id?: number;
          name: string;
        };
        Update: {
          id?: number;
          name?: string;
        };
        Relationships: [];
      };
      master_degree_families: {
        Row: {
          id: number;
          name: string;
        };
        Insert: {
          id: number;
          name: string;
        };
        Update: {
          id?: number;
          name?: string;
        };
        Relationships: [];
      };
      master_degrees: {
        Row: {
          degree_family_id: number | null;
          id: number;
          is_level_gate: boolean | null;
          name: string;
          qualification_level_id: number;
        };
        Insert: {
          degree_family_id?: number | null;
          id?: number;
          is_level_gate?: boolean | null;
          name: string;
          qualification_level_id: number;
        };
        Update: {
          degree_family_id?: number | null;
          id?: number;
          is_level_gate?: boolean | null;
          name?: string;
          qualification_level_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: "master_degrees_degree_family_id_fkey";
            columns: ["degree_family_id"];
            isOneToOne: false;
            referencedRelation: "master_degree_families";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "master_degrees_qualification_level_id_fkey";
            columns: ["qualification_level_id"];
            isOneToOne: false;
            referencedRelation: "master_qualification_levels";
            referencedColumns: ["id"];
          },
        ];
      };
      master_functional_areas: {
        Row: {
          id: number;
          name: string;
        };
        Insert: {
          id?: number;
          name: string;
        };
        Update: {
          id?: number;
          name?: string;
        };
        Relationships: [];
      };
      master_qualification_levels: {
        Row: {
          id: number;
          name: string;
        };
        Insert: {
          id: number;
          name: string;
        };
        Update: {
          id?: number;
          name?: string;
        };
        Relationships: [];
      };
      master_sectors: {
        Row: {
          id: number;
          legacy_key: string;
          name: string;
        };
        Insert: {
          id: number;
          legacy_key: string;
          name: string;
        };
        Update: {
          id?: number;
          legacy_key?: string;
          name?: string;
        };
        Relationships: [];
      };
      master_specializations: {
        Row: {
          degree_id: number | null;
          id: number;
          name: string;
        };
        Insert: {
          degree_id?: number | null;
          id?: number;
          name: string;
        };
        Update: {
          degree_id?: number | null;
          id?: number;
          name?: string;
        };
        Relationships: [
          {
            foreignKeyName: "master_specializations_degree_id_fkey";
            columns: ["degree_id"];
            isOneToOne: false;
            referencedRelation: "master_degrees";
            referencedColumns: ["id"];
          },
        ];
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
          agreed_to_terms: boolean | null;
          avatar_url: string | null;
          category_id: number | null;
          certification_ids: number[] | null;
          created_at: string;
          date_of_birth: string | null;
          email: string;
          gender: string | null;
          id: string;
          is_pwd: boolean | null;
          name: string | null;
          phone_number: string | null;
          role: string;
          state_id: number | null;
          updated_at: string;
        };
        Insert: {
          agreed_to_terms?: boolean | null;
          avatar_url?: string | null;
          category_id?: number | null;
          certification_ids?: number[] | null;
          created_at?: string;
          date_of_birth?: string | null;
          email: string;
          gender?: string | null;
          id: string;
          is_pwd?: boolean | null;
          name?: string | null;
          phone_number?: string | null;
          role?: string;
          state_id?: number | null;
          updated_at?: string;
        };
        Update: {
          agreed_to_terms?: boolean | null;
          avatar_url?: string | null;
          category_id?: number | null;
          certification_ids?: number[] | null;
          created_at?: string;
          date_of_birth?: string | null;
          email?: string;
          gender?: string | null;
          id?: string;
          is_pwd?: boolean | null;
          name?: string | null;
          phone_number?: string | null;
          role?: string;
          state_id?: number | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "master_category_reservations";
            referencedColumns: ["id"];
          },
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
      user_experiences: {
        Row: {
          created_at: string | null;
          exp_years: number;
          functional_area_id: number;
          id: string;
          user_id: string;
        };
        Insert: {
          created_at?: string | null;
          exp_years?: number;
          functional_area_id: number;
          id?: string;
          user_id: string;
        };
        Update: {
          created_at?: string | null;
          exp_years?: number;
          functional_area_id?: number;
          id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "user_experiences_functional_area_id_fkey";
            columns: ["functional_area_id"];
            isOneToOne: false;
            referencedRelation: "master_functional_areas";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "user_experiences_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      user_preferences: {
        Row: {
          alert_frequency: string;
          categories: string[];
          created_at: string;
          preferred_sector_ids: number[] | null;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          alert_frequency?: string;
          categories?: string[];
          created_at?: string;
          preferred_sector_ids?: number[] | null;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          alert_frequency?: string;
          categories?: string[];
          created_at?: string;
          preferred_sector_ids?: number[] | null;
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
      user_qualifications: {
        Row: {
          created_at: string;
          degree_id: number | null;
          id: string;
          passing_year: number | null;
          qualification_level_id: number;
          specialization_id: number | null;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          degree_id?: number | null;
          id?: string;
          passing_year?: number | null;
          qualification_level_id: number;
          specialization_id?: number | null;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          degree_id?: number | null;
          id?: string;
          passing_year?: number | null;
          qualification_level_id?: number;
          specialization_id?: number | null;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "user_qualifications_degree_id_fkey";
            columns: ["degree_id"];
            isOneToOne: false;
            referencedRelation: "master_degrees";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "user_qualifications_qualification_level_id_fkey";
            columns: ["qualification_level_id"];
            isOneToOne: false;
            referencedRelation: "master_qualification_levels";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "user_qualifications_specialization_id_fkey";
            columns: ["specialization_id"];
            isOneToOne: false;
            referencedRelation: "master_specializations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "user_qualifications_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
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
      get_eligible_jobs_count: { Args: { p_user_id: string }; Returns: number };
      get_eligible_jobs_mvp: {
        Args: { p_user_id: string };
        Returns: {
          id: string;
          match_tier: number;
          role_name: string;
          total_relevance_score: number;
        }[];
      };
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
      is_onboarding_complete: { Args: { uid: string }; Returns: boolean };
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
