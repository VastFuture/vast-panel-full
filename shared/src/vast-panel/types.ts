export interface User {
  id: string;
  username: string;
  email: string;
  role: "admin" | "user";
}

export interface SSHService {
  id: string;
  status: "running" | "stopped" | "unknown";
  port: number;
  host: string;
  startTime?: string;
}

export interface ProxyConfig {
  id: string;
  serviceName: string;
  localPort: number;
  publicUrl?: string;
  status: "active" | "idle" | "paused";
}
