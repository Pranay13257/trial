export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role?: string;
}

export interface AuthContext {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  logout: () => void;
}

export interface NavLink {
  label: string;
  href: string;
  icon?: React.ReactNode;
}
