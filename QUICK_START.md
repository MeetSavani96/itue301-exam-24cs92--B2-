# MediSlot - Quick Start Guide

## ⚡ Fast Setup (5 Minutes)

### Step 1: Fix MongoDB Permissions ⚠️ IMPORTANT

1. Go to https://cloud.mongodb.com
2. Login to your Atlas account
3. Click **Database Access** (left sidebar)
4. Find user: `meetsavani673_db_user`
5. Click **EDIT**
6. Change **Database User Privileges** to: **Atlas Admin** or **Read and write to any database**
7. Click **Update User**
8. Wait 1-2 minutes for changes to propagate

### Step 2: Seed Database

Open Terminal 1:
```bash
cd itue301-exam-24cs092-B/backend
npm run seed
```

**Expected Output:**
```
MongoDB connected: ...
Seeded Dr. Amit (Cardiologist, Rs.500, available=true)
Seeded Dr. Priya (Dentist, Rs.300, available=true)
Seeded Dr. Rahul (Neurologist, Rs.800, available=false)
Seeded demo patient patient@medislot.com / Patient@123
Seed complete.
```

### Step 3: Start Backend

Same Terminal 1:
```bash
node server.js
```

**Expected Output:**
```
MongoDB connected: ...
MediSlot API listening on port 5000
```

**Keep this terminal running!**

### Step 4: Start Frontend

Open Terminal 2:
```bash
cd itue301-exam-24cs092-B/frontend
npm run dev
```

**Expected Output:**
```
  VITE v8.4.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**Keep this terminal running!**

### Step 5: Test the Application

Open browser: http://localhost:5173

**Demo Accounts:**
- Patient: `patient@medislot.com` / `Patient@123`
- Doctor: `amit@medislot.com` / `Doctor@123`

---

## 🧪 Quick Test Flow

### As Patient:
1. Login with patient@medislot.com / Patient@123
2. Click **Book Appointment**
3. Select **Dr. Amit - Cardiologist**
4. Choose tomorrow's date
5. Select **10:00** time slot
6. Choose **In-Person** (₹500) or **Video** (₹400)
7. Click **Book Appointment**
8. See success message with appointment number
9. Click **My Appointments** to view
10. Try **Cancel** button

### As Doctor:
1. Logout
2. Login with amit@medislot.com / Doctor@123
3. Click **Doctor Panel**
4. See patient appointments
5. Click **Mark as checked-in**
6. Click **Mark as in-consultation**
7. Click **Mark as completed**

---

## 📊 Verify Features

### 1. Lazy Loading
- Open Browser DevTools (F12)
- Go to **Network** tab
- Filter: **JS**
- Navigate to **Doctor Panel**
- Look for `DoctorPanel-*.js` file loading separately ✅

### 2. Caching
- Open Browser DevTools (F12)
- Go to **Network** tab
- Refresh **Book Appointment** page
- Find request to `/api/v1/doctors`
- Check **Response Headers**: `X-Cache: MISS`
- Refresh again within 60 seconds
- Check headers: `X-Cache: HIT` ✅

### 3. Filters
- Go to **My Appointments**
- Book multiple appointments (different doctors/times)
- Use **Status Filter**: Select "Booked"
- Use **Visit Type Filter**: Select "Video"
- Verify both filters work together ✅

### 4. Double Booking Prevention
- Book appointment: Dr. Amit, Tomorrow, 10:00
- Try booking again: Dr. Amit, Tomorrow, 10:00
- Should see error: "This time slot is already booked" ✅

### 5. Fee Calculation
- Select **Dr. Amit** (₹500)
- Choose **In-Person**: Shows ₹500
- Change to **Video**: Shows ₹400 (20% discount) ✅

---

## 🐛 Troubleshooting

### Backend won't start
```
Error: MONGO_URI is not defined
```
**Fix:** Create `backend/.env` file with MongoDB connection string

### Frontend API errors
```
Network Error / Cannot connect
```
**Fix:** 
1. Ensure backend is running on port 5000
2. Check `frontend/.env` has `VITE_API_URL=http://localhost:5000`

### Seed script fails
```
user is not allowed to do action [insert]
```
**Fix:** Update MongoDB Atlas user permissions (Step 1 above)

### Cannot book appointments
**Check:**
1. Backend running?
2. MongoDB user has write permissions?
3. Logged in as patient (not doctor)?
4. Selected an **available** doctor?

---

## 🎯 Exam Demonstration Points

### Show Examiner:

1. **Routing**
   - Protected routes redirect to login
   - Doctor-only routes for doctor panel
   - 404 page for invalid URLs

2. **Authentication**
   - Registration creates patient
   - Login returns JWT token
   - Logout clears token and redirects

3. **Lazy Loading**
   - DoctorPanel loads in separate chunk
   - Suspense shows "Loading doctor tools..."

4. **API Integration**
   - Real data from MongoDB (not hardcoded)
   - Loading spinners during API calls
   - Error messages from backend

5. **Caching**
   - X-Cache headers (MISS/HIT)
   - Faster response on cache hit

6. **Business Logic**
   - Fee calculation (backend-side)
   - Slot conflict prevention (409 error)
   - Status flow enforcement
   - Cancel updates state without refetch

7. **Design**
   - Responsive on mobile
   - Professional medical theme
   - Smooth animations
   - Color-coded statuses

---

## 📸 Screenshots Needed

Capture these for exam submission:

- [ ] Login page
- [ ] Registration page  
- [ ] Home dashboard
- [ ] Book appointment form (filled)
- [ ] Fee calculation (video vs in-person)
- [ ] My appointments page (with data)
- [ ] Filters in action
- [ ] Cancel confirmation
- [ ] Doctor panel
- [ ] Status update buttons
- [ ] Mobile view (responsive)
- [ ] Network tab (lazy loading)
- [ ] Network tab (X-Cache headers)
- [ ] MongoDB collections (Atlas dashboard)

---

## 🚀 Production Build

Test production build:

```bash
cd itue301-exam-24cs092-B/frontend
npm run build
```

**Expected:**
- Main bundle: ~342 KB
- DoctorPanel chunk: ~2 KB (separate)
- CSS files: ~15 KB

Preview production build:
```bash
npm run preview
```

---

## 📞 Support

If issues persist:

1. Check `backend/server.js` console for errors
2. Check browser console (F12) for frontend errors
3. Verify `.env` files in both frontend and backend
4. Ensure MongoDB Atlas user has write permissions
5. Test MongoDB connection: `npm run seed`

---

**Ready for Exam!** ✅

**Student:** Meet Savani (24CS092)  
**Project:** MediSlot - Clinic Appointment Booking System  
**Subject:** ITUE301 - Advanced Web Development Frameworks
