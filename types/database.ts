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
      profiles: {
        Row: {
          id: string;
          role: 'admin' | 'customer';
          full_name: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          role?: 'admin' | 'customer';
          full_name?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          role?: 'admin' | 'customer';
          full_name?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      services: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          price: number | null;
          duration_minutes: number | null;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          price?: number | null;
          duration_minutes?: number | null;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          price?: number | null;
          duration_minutes?: number | null;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      portfolio_items: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          image_path: string;
          category: string | null;
          alt_text: string | null;
          is_published: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
          media_type: 'image' | 'video' | null;
          media_path: string | null;
          video_poster_path: string | null;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          image_path: string;
          category?: string | null;
          alt_text?: string | null;
          is_published?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
          media_type?: 'image' | 'video' | null;
          media_path?: string | null;
          video_poster_path?: string | null;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          image_path?: string;
          category?: string | null;
          alt_text?: string | null;
          is_published?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
          media_type?: 'image' | 'video' | null;
          media_path?: string | null;
          video_poster_path?: string | null;
        };
      };
      bookings: {
        Row: {
          id: string;
          customer_name: string;
          customer_email: string;
          customer_phone: string | null;
          service_id: string | null;
          requested_date: string | null;
          requested_time: string | null;
          status: 'pending' | 'confirmed' | 'rejected' | 'cancelled';
          customer_message: string | null;
          admin_notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_name: string;
          customer_email: string;
          customer_phone?: string | null;
          service_id?: string | null;
          requested_date?: string | null;
          requested_time?: string | null;
          status?: 'pending' | 'confirmed' | 'rejected' | 'cancelled';
          customer_message?: string | null;
          admin_notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_name?: string;
          customer_email?: string;
          customer_phone?: string | null;
          service_id?: string | null;
          requested_date?: string | null;
          requested_time?: string | null;
          status?: 'pending' | 'confirmed' | 'rejected' | 'cancelled';
          customer_message?: string | null;
          admin_notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      inquiries: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string | null;
          message: string;
          status: 'new' | 'read' | 'responded';
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone?: string | null;
          message: string;
          status?: 'new' | 'read' | 'responded';
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          phone?: string | null;
          message?: string;
          status?: 'new' | 'read' | 'responded';
          created_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          booking_id: string | null;
          inquiry_id: string | null;
          type: 'booking_request' | 'booking_confirmed' | 'booking_rejected' | 'booking_cancelled' | 'inquiry_received';
          recipient_email: string;
          status: 'pending' | 'sent' | 'failed';
          error_message: string | null;
          created_at: string;
          sent_at: string | null;
        };
        Insert: {
          id?: string;
          booking_id?: string | null;
          inquiry_id?: string | null;
          type: 'booking_request' | 'booking_confirmed' | 'booking_rejected' | 'booking_cancelled' | 'inquiry_received';
          recipient_email: string;
          status?: 'pending' | 'sent' | 'failed';
          error_message?: string | null;
          created_at?: string;
          sent_at?: string | null;
        };
        Update: {
          id?: string;
          booking_id?: string | null;
          inquiry_id?: string | null;
          type?: 'booking_request' | 'booking_confirmed' | 'booking_rejected' | 'booking_cancelled' | 'inquiry_received';
          recipient_email?: string;
          status?: 'pending' | 'sent' | 'failed';
          error_message?: string | null;
          created_at?: string;
          sent_at?: string | null;
        };
      };
      collaborators: {
        Row: {
          id: string;
          company_name: string;
          logo_path: string;
          website_url: string | null;
          description: string | null;
          collaboration_type: 'client' | 'partner' | 'vendor' | 'featured';
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_name: string;
          logo_path: string;
          website_url?: string | null;
          description?: string | null;
          collaboration_type: 'client' | 'partner' | 'vendor' | 'featured';
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_name?: string;
          logo_path?: string;
          website_url?: string | null;
          description?: string | null;
          collaboration_type?: 'client' | 'partner' | 'vendor' | 'featured';
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      team_members: {
        Row: {
          id: string;
          name: string;
          role: string;
          bio: string | null;
          photo_path: string;
          email: string | null;
          social_links: Json | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          role: string;
          bio?: string | null;
          photo_path: string;
          email?: string | null;
          social_links?: Json | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          role?: string;
          bio?: string | null;
          photo_path?: string;
          email?: string | null;
          social_links?: Json | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      testimonials: {
        Row: {
          id: string;
          client_name: string;
          client_title: string | null;
          client_company: string | null;
          testimonial_text: string;
          client_photo_path: string | null;
          rating: number | null;
          featured: boolean;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          client_name: string;
          client_title?: string | null;
          client_company?: string | null;
          testimonial_text: string;
          client_photo_path?: string | null;
          rating?: number | null;
          featured?: boolean;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          client_name?: string;
          client_title?: string | null;
          client_company?: string | null;
          testimonial_text?: string;
          client_photo_path?: string | null;
          rating?: number | null;
          featured?: boolean;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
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
  };
}
