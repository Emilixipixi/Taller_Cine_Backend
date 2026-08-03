import jwt from "jsonwebtoken";

const JWT_SECRET_ENV = process.env.JWT_SECRET;
const JWT_ISSUER_ENV = process.env.JWT_ISSUER;

if (!JWT_SECRET_ENV || !JWT_ISSUER_ENV) {
  throw new Error("JWT_SECRET o JWT_ISSUER no estan definidos en el archivo .env");
}

const JWT_SECRET: string = JWT_SECRET_ENV;
const JWT_ISSUER: string = JWT_ISSUER_ENV;

const TIEMPO_EXPIRACION_SEGUNDOS = 3600;

export interface PayloadToken {
  rol: string;
  iss: string;
  sub: string;
  iat: number;
  exp: number;
}

export function generarToken(username: string, rol: string): string {
  return jwt.sign(
    { rol },
    JWT_SECRET,
    {
      issuer: JWT_ISSUER,
      subject: username,
      expiresIn: TIEMPO_EXPIRACION_SEGUNDOS,
    }
  );
}

export function validarToken(token: string): PayloadToken | null {
  try {
    const payload = jwt.verify(token, JWT_SECRET, {
      issuer: JWT_ISSUER,
    });

    if (typeof payload === "string" || !("rol" in payload)) {
      return null;
    }

    return payload as unknown as PayloadToken;
  } catch {
    return null;
  }
}