# MongoDB Migration Guide

## What Changed?

We've migrated from a local JSON file (`data.json`) to a **real MongoDB database**. This gives you:

- ✅ **Scalability**: Handle thousands of records
- ✅ **Performance**: Indexed queries are lightning fast
- ✅ **Security**: User data is isolated by userId
- ✅ **Learning**: Real-world backend development experience

---

## Setup Instructions

### 1. Install MongoDB

**Option A: MongoDB Community Edition (Local)**
- Download from: https://www.mongodb.com/try/download/community
- Install and run MongoDB locally on port `27017`

**Option B: MongoDB Atlas (Cloud - Recommended for Learning)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a FREE account
3. Create a FREE cluster (M0 tier)
4. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

### 2. Configure Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/finance-app
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/finance-app
JWT_SECRET=your-super-secret-jwt-key-change-this
```

**Important**: Never commit `.env` to Git! It's already in `.gitignore`.

### 3. Start the Server

```bash
cd server
npm run dev
```

You should see:
```
✅ MongoDB Connected Successfully
📊 Database: finance-app
Server is running on port 5000
```

---

## Understanding the New Architecture

### Mongoose Models (in `src/models/`)

Each model represents a **collection** in MongoDB:

```typescript
// Example: Expense.ts
export interface IExpense extends Document {
    userId: string;      // Links to the user who owns this expense
    title: string;
    amount: number;
    category: string;
    date: Date;
}
```

**Key Concepts:**
- `Schema`: Defines the structure of your data
- `Model`: Provides methods to interact with the database
- `Document`: A single record in the collection
- `timestamps: true`: Auto-adds `createdAt` and `updatedAt` fields

### Controllers (Updated)

Old way (JSON file):
```typescript
const store = await getStore();
store.expenses.push(newExpense);
await saveStore(store);
```

New way (MongoDB):
```typescript
const newExpense = new Expense({ userId, title, amount, category, date });
await newExpense.save();
```

**Benefits:**
- No need to load entire dataset into memory
- Automatic validation
- Built-in error handling
- Supports complex queries

---

## Common MongoDB Operations

### Create (Insert)
```typescript
const expense = new Expense({ userId, title, amount, category, date });
await expense.save();
```

### Read (Query)
```typescript
// Find all expenses for a user
const expenses = await Expense.find({ userId });

// Find one expense by ID
const expense = await Expense.findById(id);

// Find with filters
const foodExpenses = await Expense.find({ userId, category: 'Food' });
```

### Update
```typescript
await Expense.findByIdAndUpdate(id, { amount: 5000 }, { new: true });
```

### Delete
```typescript
await Expense.findByIdAndDelete(id);
```

---

## Migration Checklist

- [x] Install `mongoose` package
- [x] Create database connection (`config/database.ts`)
- [x] Create Mongoose models for all entities
- [x] Update `expensesController.ts` (example)
- [ ] Update remaining controllers (income, budget, goals, etc.)
- [ ] Update AI controller to use MongoDB
- [ ] Test all API endpoints
- [ ] Seed initial data (optional)

---

## Next Steps

1. **Test the Expenses API**: Use Postman or the frontend to create/read/delete expenses
2. **Update Other Controllers**: Follow the pattern in `expensesController.ts`
3. **Add Indexes**: For better performance on frequently queried fields
4. **Implement Pagination**: For large datasets
5. **Add Data Validation**: Use Mongoose validators

---

## Troubleshooting

**Error: "MongooseServerSelectionError"**
- MongoDB is not running. Start MongoDB service.
- Check your `MONGODB_URI` in `.env`

**Error: "Authentication failed"**
- Check username/password in connection string (for Atlas)

**Data not showing up?**
- Make sure you're logged in (JWT token is valid)
- Check that `userId` matches between user and data

---

## Learning Resources

- Mongoose Docs: https://mongoosejs.com/docs/guide.html
- MongoDB University (Free): https://university.mongodb.com/
- Mongoose Cheat Sheet: https://mongoosejs.com/docs/api.html
