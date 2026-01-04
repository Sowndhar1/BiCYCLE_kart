# 🚀 Quick Setup Guide - BicycleKart

## 🔧 **Current Issue: MongoDB Connection**

The proxy errors you're seeing are because the backend can't connect to MongoDB. Here are the quickest solutions:

## ✅ **Solution 1: Install MongoDB (Recommended)**

### **Windows:**
1. Download MongoDB Community Server: https://www.mongodb.com/try/download/community
2. Run the installer (choose "Complete" installation)
3. MongoDB will be installed and start automatically
4. Restart your backend server

### **macOS:**
```bash
brew install mongodb-community
brew services start mongodb-community
```

### **Linux (Ubuntu):**
```bash
sudo apt update
sudo apt install mongodb
sudo systemctl start mongodb
```

## ✅ **Solution 2: Use MongoDB Atlas (Cloud - Easiest)**

1. Go to https://www.mongodb.com/atlas
2. Create a free account
3. Create a new cluster (free tier)
4. Get your connection string
5. Create a `.env` file in the `backend` folder:

```env
MONGO_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/bicycleKart?retryWrites=true&w=majority
```

## ✅ **Solution 3: Quick Test (No MongoDB)**

If you want to test the frontend without MongoDB:

1. **Frontend is already working** ✅ (http://localhost:3000)
2. **Backend will start** but show database connection warnings
3. **Some features won't work** (product loading, etc.)

## 🎯 **Current Status:**

- ✅ **Frontend**: Running on http://localhost:3000
- ⚠️ **Backend**: Running on http://localhost:4000 (but needs MongoDB)
- ❌ **Database**: Not connected (causing proxy errors)

## 🚀 **Next Steps:**

1. **Choose one of the solutions above**
2. **Restart the backend server** after MongoDB is set up
3. **Test the API**: Visit http://localhost:4000/api/test
4. **Enjoy your enhanced BicycleKart!** 🚲

## 🔍 **Testing Your Setup:**

Once MongoDB is connected, you should see:
```
✅ MongoDB Connected Successfully!
📊 Found 9 products in database
🚀 Server running on http://localhost:4000
```

And the proxy errors should disappear from your frontend console.

---

**Need help?** The enhanced server will now try multiple connection methods and provide clear error messages to help you get set up quickly! 