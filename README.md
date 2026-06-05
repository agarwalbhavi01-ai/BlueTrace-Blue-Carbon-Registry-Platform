# BlueTrace – Blue Carbon Registry Platform

## Overview

BlueTrace is a web-based platform designed to monitor, manage, and verify Blue Carbon restoration projects. The platform allows users to register restoration initiatives such as mangrove, seagrass, and salt marsh conservation projects while maintaining a transparent and organized registry.

The project integrates modern web technologies along with blockchain concepts to improve transparency and traceability in environmental conservation efforts.

---

## Features

### Project Management

* Add new Blue Carbon projects
* View all registered projects
* Edit project details
* Delete projects
* Centralized project registry

### Dashboard

* View project statistics
* Monitor carbon sequestration estimates
* Track ecosystem restoration initiatives

### Blue Carbon Information Portal

* Educational section explaining:

  * Blue Carbon
  * Mangroves
  * Seagrasses
  * Salt Marshes
* Benefits of Blue Carbon ecosystems
* Climate change mitigation awareness

### Blockchain Integration

* Smart contract developed using Solidity
* Local blockchain deployment using Hardhat
* CarbonRegistry smart contract for project verification

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Tailwind CSS
* Axios

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Blockchain

* Solidity
* Hardhat
* Ethers.js

---

## Project Structure

BlueTrace

frontend/

─ src/

─ pages/

─ components/


backend/

─ models/

─ server.js

│
blockchain/

─ contracts/

─ scripts/

─ hardhat.config.js

---



### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npx nodemon server.js
```

### Blockchain

```bash
cd blockchain
npm install
npx hardhat node
```

---

## Future Enhancements

* User authentication
* Image upload support
* Carbon credit calculations
* Blockchain verification system
* Project approval workflow
* Search and filter functionality
* Interactive maps
* Analytics dashboard

---

## Objective

To create a transparent and scalable platform that supports Blue Carbon ecosystem restoration efforts through efficient project management and blockchain-based verification.

INTERFACE SCREENSHOTS 

HOME PAGE
<img width="1897" height="892" alt="Screenshot 2026-06-05 135832" src="https://github.com/user-attachments/assets/24572c19-254e-4c3b-97ac-32cb8a508b0c" />
DASHBOARD
<img width="1876" height="912" alt="Screenshot 2026-06-05 140049" src="https://github.com/user-attachments/assets/89af39e1-57e1-4afb-a035-be4d500005a4" />
REGISTRY PAGE
<img width="1892" height="671" alt="Screenshot 2026-06-05 140111" src="https://github.com/user-attachments/assets/97c3310f-5e6e-4910-9b1a-5fcfcd0b0f28" />
ADD PROJECT 
<img width="1872" height="887" alt="image" src="https://github.com/user-attachments/assets/77f4f7ab-cb3d-4430-ad8b-6ac9f94fa02f" />






