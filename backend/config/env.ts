import { env } from "cloudflare:workers";

export const SERVER_PORT = env.PORT || 5000;

export const saltRounds = 10;

export const REACTURL = env.REACT_URL;

export const JWT_SECRET = env.JWT_SECRET;

export const ADMIN_SECRET_KEY = env.ADMIN_SECRET_KEY;
