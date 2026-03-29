# LazTrack Backend 🚀

**REST API for LazTrack** — a transparent donation and aid distribution platform where every contribution is tracked, every beneficiary is verified, and every delivery is backed by proof.

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)

---

## 📖 About

LazTrack Backend provides the core business logic, data management, and security for the LazTrack ecosystem. It handles user authentication, project management, beneficiary verification, and the proof-of-delivery workflow.

The architecture follows a clean **Controller-Service-Route** pattern, ensuring scalability and maintainability.

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: SQLite (Development) / Prisma 7 ORM
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs
- **Validation**: Strict TypeScript models

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm / yarn / pnpm

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/CodeKageFX/OpenTrack-backend.git
    cd OpenTrack-backend
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Setup the database**:
    ```bash
    npx prisma generate
    npx prisma db push
    ```

### Environment Variables

Create a `.env` file in the root directory and add the following (refer to `.env.example`):

```bash
PORT=5000
NODE_ENV=development
DATABASE_URL="file:./dev.db"
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
SUPER_ADMIN_EMAIL=admin@laztrack.com
SUPER_ADMIN_PASSWORD=securepassword
```

### Running the Server

- **Development Mode**:
  ```bash
  npm run dev
  ```
- **Production Mode**:
  ```bash
  npm run build
  npm start
  ```

---

## 🔑 API Overview

### Authentication Routes

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user | No |
| `POST` | `/api/auth/login` | Login and receive a JWT | No |
| `GET` | `/api/auth/me` | Get currently logged-in user info | Yes |

---

## 📂 Project Structure

```text
src/
├── controllers/    # Request handlers
├── services/       # Business logic (interactions with database)
├── routes/         # Express route definitions
├── middleware/     # Custom Express middlewares (Auth, Validation)
├── lib/            # Shared utilities and configurations
├── types/          # TypeScript interfaces and types
├── prisma/         # Prisma schema and client initialization
└── index.ts        # Entry point
```

---

## 🤝 Contributing

We welcome contributions! Please see our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on branching and PR submissions.

## 📜 License

Distributed under the **MIT License**. See [LICENSE](./LICENSE) for more information.

---

## 🔗 Related Repositories

- **Frontend**: [LazTrack Frontend](https://github.com/CodeKageFX/OpenTrack)

---

Developed with ❤️ by **CodeKage** (2025)
