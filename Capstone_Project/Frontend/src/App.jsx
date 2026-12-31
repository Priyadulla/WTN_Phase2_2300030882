
import { useMemo, useState } from "react";
import {
  AppBar, Toolbar, Box, Container, Typography, Button, Stack,
  Grid, Card, CardMedia, CardContent, TextField, MenuItem,
  Paper, Chip, Dialog, DialogTitle, DialogContent, DialogActions,
  IconButton, Drawer, List, ListItemButton, ListItemText,
  Divider, Table, TableBody, TableCell, TableHead, TableRow,
  Alert, Rating, InputAdornment, Avatar, Autocomplete
} from "@mui/material";

import {
  Menu as MenuIcon, Hotel as HotelIcon, Search, Login, PersonAdd,
  CalendarMonth, LocationOn, Star, Close, Dashboard, ReceiptLong,
  Reviews, Payments, ManageAccounts, MeetingRoom
} from "@mui/icons-material";

import "./App.css";

const API_URL = "http://localhost:8084/api";

// Replace this with your actual UPI ID before accepting payments.
const UPI_ID = "yourname@okaxis";
const UPI_NAME = "StayEasy Hotel Booking";

const today = new Date().toISOString().slice(0, 10);

const money = value =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

// DESTINATION OPTIONS

const destinations = [
  "Mangalagiri, Andhra Pradesh",
  "Vijayawada, Andhra Pradesh",
  "Guntur, Andhra Pradesh",
  "Amaravati, Andhra Pradesh",
  "Tenali, Andhra Pradesh",
  "Tadepalli, Andhra Pradesh",
  "Narasaraopet, Andhra Pradesh",
  "Ongole, Andhra Pradesh",
  "Nellore, Andhra Pradesh",
  "Tirupati, Andhra Pradesh",
  "Visakhapatnam, Andhra Pradesh",
  "Araku Valley, Andhra Pradesh",
  "Rajahmundry, Andhra Pradesh",
  "Kakinada, Andhra Pradesh",
  "Eluru, Andhra Pradesh",
  "Anantapur, Andhra Pradesh",
  "Kurnool, Andhra Pradesh",
  "Kadapa, Andhra Pradesh",
  "Hyderabad, Telangana",
  "Warangal, Telangana",
  "Karimnagar, Telangana",
  "Chennai, Tamil Nadu",
  "Coimbatore, Tamil Nadu",
  "Madurai, Tamil Nadu",
  "Ooty, Tamil Nadu",
  "Kodaikanal, Tamil Nadu",
  "Bengaluru, Karnataka",
  "Mysuru, Karnataka",
  "Mangaluru, Karnataka",
  "Mumbai, Maharashtra",
  "Pune, Maharashtra",
  "Nagpur, Maharashtra",
  "Goa, India",
  "Delhi, India",
  "Jaipur, Rajasthan",
  "Udaipur, Rajasthan",
  "Kochi, Kerala",
  "Munnar, Kerala",
  "Alleppey, Kerala",
  "Kozhikode, Kerala",
  "Kolkata, West Bengal",
  "Darjeeling, West Bengal",
  "Shimla, Himachal Pradesh",
  "Manali, Himachal Pradesh",
  "Rishikesh, Uttarakhand",
  "Dehradun, Uttarakhand",
  "Varanasi, Uttar Pradesh",
  "Agra, Uttar Pradesh",
  "Lucknow, Uttar Pradesh",
  "Amritsar, Punjab",
  "Srinagar, Jammu and Kashmir"
];

// POPULAR NEARBY DESTINATIONS

const nearbyDestinations = [
  "Mangalagiri, Andhra Pradesh",
  "Vijayawada, Andhra Pradesh",
  "Guntur, Andhra Pradesh",
  "Amaravati, Andhra Pradesh",
  "Tenali, Andhra Pradesh",
  "Tadepalli, Andhra Pradesh",
  "Ongole, Andhra Pradesh",
  "Visakhapatnam, Andhra Pradesh"
];

// SAMPLE HOTEL DATA

const hotelLocations = [
  {
    name: "Grand Palace Hotel",
    location: "Hyderabad, Telangana",
    price: 3500,
    rating: 4.8,
    type: "Luxury",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200"
  },
  {
    name: "Ocean View Resort",
    location: "Visakhapatnam, Andhra Pradesh",
    price: 2800,
    rating: 4.6,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200"
  },
  {
    name: "Royal Comfort Inn",
    location: "Vijayawada, Andhra Pradesh",
    price: 1800,
    rating: 4.4,
    type: "Budget",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200"
  },
  {
    name: "Green Valley Hotel",
    location: "Guntur, Andhra Pradesh",
    price: 2200,
    rating: 4.3,
    type: "Business",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200"
  },
  {
    name: "Mangalagiri Grand",
    location: "Mangalagiri, Andhra Pradesh",
    price: 2000,
    rating: 4.5,
    type: "Luxury",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200"
  },
  {
    name: "Amaravati Residency",
    location: "Amaravati, Andhra Pradesh",
    price: 2500,
    rating: 4.5,
    type: "Business",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200"
  },
  {
    name: "Tirupati Comfort Stay",
    location: "Tirupati, Andhra Pradesh",
    price: 1900,
    rating: 4.2,
    type: "Budget",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200"
  },
  {
    name: "Chennai Grand Residency",
    location: "Chennai, Tamil Nadu",
    price: 3200,
    rating: 4.6,
    type: "Luxury",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200"
  },
  {
    name: "Bengaluru Business Hotel",
    location: "Bengaluru, Karnataka",
    price: 3000,
    rating: 4.5,
    type: "Business",
    image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=1200"
  },
  {
    name: "Mumbai Sea Palace",
    location: "Mumbai, Maharashtra",
    price: 5000,
    rating: 4.8,
    type: "Luxury",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200"
  },
  {
    name: "Goa Beach Resort",
    location: "Goa, India",
    price: 4500,
    rating: 4.7,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200"
  },
  {
    name: "Delhi Royal Suites",
    location: "Delhi, India",
    price: 3800,
    rating: 4.5,
    type: "Luxury",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200"
  },
  {
    name: "Kochi Backwater Resort",
    location: "Kochi, Kerala",
    price: 3300,
    rating: 4.6,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200"
  },
  {
    name: "Ooty Hill View",
    location: "Ooty, Tamil Nadu",
    price: 2700,
    rating: 4.7,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200"
  },
  {
    name: "Araku Valley Retreat",
    location: "Araku Valley, Andhra Pradesh",
    price: 2400,
    rating: 4.6,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200"
  }
];

const initialHotels = hotelLocations.map((h, index) => ({
  id: index + 1,
  ...h
}));

const initialRooms = initialHotels.flatMap((hotel, index) => [
  {
    id: index * 3 + 1,
    hotelId: hotel.id,
    category: "Standard",
    number: `${index + 1}01`,
    price: hotel.price,
    capacity: 2,
    total: 5
  },
  {
    id: index * 3 + 2,
    hotelId: hotel.id,
    category: "Deluxe",
    number: `${index + 1}02`,
    price: hotel.price + 1000,
    capacity: 3,
    total: 4
  },
  {
    id: index * 3 + 3,
    hotelId: hotel.id,
    category: "Family Suite",
    number: `${index + 1}03`,
    price: hotel.price + 2500,
    capacity: 5,
    total: 2
  }
]);

const roomCategories = [
  "Standard",
  "Deluxe",
  "Super Deluxe",
  "Premium",
  "Executive",
  "Family",
  "Family Suite",
  "Sea View",
  "Suite",
  "Presidential Suite"
];

const menuItems = [
  ["Home", <Dashboard />],
  ["Availability", <Search />],
  ["Customer Profile", <ManageAccounts />],
  ["Hotel Management", <HotelIcon />],
  ["Room Management", <MeetingRoom />],
  ["Booking History", <ReceiptLong />],
  ["Check-in / Check-out", <CalendarMonth />],
  ["Payment & Billing", <Payments />],
  ["Customer Reviews", <Reviews />]
];

function PageHeading({ title, subtitle }) {
  return (
    <Box className="page-heading">
      <Typography variant="overline" color="primary" fontWeight={800}>
        STAYEASY MANAGEMENT
      </Typography>
      <Typography variant="h4" fontWeight={900}>
        {title}
      </Typography>
      <Typography color="text.secondary">
        {subtitle}
      </Typography>
    </Box>
  );
}

function TablePaper({ headers, rows }) {
  return (
    <Paper className="content-paper table-container">
      <Table size="small">
        <TableHead>
          <TableRow>
            {headers.map(h => (
              <TableCell key={h}>
                <b>{h}</b>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((row, i) => (
            <TableRow key={i}>
              {row.map((cell, j) => (
                <TableCell key={j}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}

export default function App() {
  const [page, setPage] = useState("Home");
  const [drawer, setDrawer] = useState(false);

  const [hotels, setHotels] = useState(initialHotels);
  const [rooms, setRooms] = useState(initialRooms);
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);

  const [customer, setCustomer] = useState(null);
  const [auth, setAuth] = useState("");
  const [notice, setNotice] = useState("");

  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const [selectedHotel, setSelectedHotel] = useState(null);
  const [invoice, setInvoice] = useState(null);
  const [hotelEdit, setHotelEdit] = useState(null);
  const [roomEdit, setRoomEdit] = useState(null);

  const [paymentDialog, setPaymentDialog] = useState(false);
  const [selectedPaymentBooking, setSelectedPaymentBooking] = useState(null);
  const [paymentReference, setPaymentReference] = useState("");

  const nights = checkIn && checkOut
    ? Math.max(
        1,
        Math.round(
          (new Date(checkOut) - new Date(checkIn)) / 86400000
        )
      )
    : 1;

  const filteredHotels = useMemo(
    () => hotels.filter(h => {
      if (!location.trim()) return true;

      const search = location.toLowerCase().trim();

      return (
        h.name.toLowerCase().includes(search) ||
        h.location.toLowerCase().includes(search)
      );
    }),
    [hotels, location]
  );

  function flash(message) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3500);
  }

  function go(name) {
    setPage(name);
    setDrawer(false);
  }

  function chooseDestination(place) {
    setLocation(place);
    go("Availability");
  }

  const field = (label, name, props = {}, children = null) => (
    <TextField
      label={label}
      name={name}
      fullWidth
      size="small"
      {...props}
    >
      {children}
    </TextField>
  );

  // DESTINATION SEARCH FIELD

  function DestinationField({ label = "Destination" }) {
    return (
      <Autocomplete
        freeSolo
        fullWidth
        options={destinations}
        value={location}
        inputValue={location}
        onInputChange={(event, newValue) => {
          setLocation(newValue);
        }}
        onChange={(event, newValue) => {
          setLocation(newValue || "");
        }}
        renderInput={params => (
          <TextField
            {...params}
            label={label}
            size="small"
            placeholder="Type or select a destination"
            InputProps={{
              ...params.InputProps,
              startAdornment: (
                <>
                  <InputAdornment position="start">
                    <LocationOn />
                  </InputAdornment>
                  {params.InputProps.startAdornment}
                </>
              )
            }}
          />
        )}
      />
    );
  }

  // CUSTOMER LOGIN AND REGISTRATION

  async function authenticate(e) {
    e.preventDefault();

    const currentAuth = auth;
    const form = new FormData(e.currentTarget);

    const payload = {
      name: form.get("name") || "",
      email: form.get("email"),
      password: form.get("password"),
      phone: form.get("phone") || ""
    };

    try {
      const endpoint =
        currentAuth === "register"
          ? `${API_URL}/customers/register`
          : `${API_URL}/customers/login`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      setCustomer({
        id: data.id,
        name: data.name || payload.name || payload.email.split("@")[0],
        email: data.email || payload.email,
        phone: data.phone || payload.phone
      });

      setAuth("");

      flash(
        currentAuth === "register"
          ? "Registration successful!"
          : "Login successful!"
      );
    } catch (error) {
      console.error(error);
      flash(error.message || "Unable to connect to backend.");
    }
  }

  // HOTEL MANAGEMENT

  function saveHotel(e) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const item = {
      id: hotelEdit?.id || Date.now(),
      name: form.get("name"),
      location: form.get("location"),
      price: Number(form.get("price")),
      rating: Number(form.get("rating")),
      type: form.get("type"),
      image: form.get("image") ||
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200"
    };

    setHotels(old =>
      hotelEdit
        ? old.map(h => h.id === item.id ? item : h)
        : [...old, item]
    );

    setHotelEdit(null);
    e.currentTarget.reset();
    flash("Hotel saved successfully.");
  }

  function deleteHotel(id) {
    setHotels(old => old.filter(h => h.id !== id));
    setRooms(old => old.filter(r => r.hotelId !== id));
    flash("Hotel and its rooms removed from the frontend list.");
  }

  // ROOM MANAGEMENT

  function saveRoom(e) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const item = {
      id: roomEdit?.id || Date.now(),
      hotelId: Number(form.get("hotelId")),
      category: form.get("category"),
      number: form.get("number"),
      price: Number(form.get("price")),
      capacity: Number(form.get("capacity")),
      total: Number(form.get("total"))
    };

    setRooms(old =>
      roomEdit
        ? old.map(r => r.id === item.id ? item : r)
        : [...old, item]
    );

    setRoomEdit(null);
    e.currentTarget.reset();
    flash("Room saved successfully.");
  }

  // HOTEL BOOKING

  function startBooking(hotel) {
    if (!customer) {
      setAuth("login");
      flash("Please login before booking.");
      return;
    }

    if (!checkIn || !checkOut) {
      flash("Please select check-in and check-out dates.");
      go("Availability");
      return;
    }

    if (checkIn < today) {
      flash("Check-in date cannot be in the past.");
      go("Availability");
      return;
    }

    if (checkOut <= checkIn) {
      flash("Check-out date must be after check-in date.");
      go("Availability");
      return;
    }

    const availableRooms = rooms.filter(
      r =>
        r.hotelId === hotel.id &&
        r.capacity >= guests &&
        r.total > 0
    );

    if (availableRooms.length === 0) {
      flash("No suitable rooms available for this hotel.");
      return;
    }

    setSelectedHotel(hotel);
    go("Booking");
  }

  function confirmBooking(e) {
    e.preventDefault();

    if (!customer || !selectedHotel) {
      flash("Please login and select a hotel.");
      return;
    }

    const form = new FormData(e.currentTarget);
    const roomId = Number(form.get("roomId"));

    const room = rooms.find(
      r =>
        r.id === roomId &&
        r.hotelId === selectedHotel.id &&
        r.capacity >= guests &&
        r.total > 0
    );

    if (!room) {
      flash("Please select a valid available room.");
      return;
    }

    const booking = {
      id: Date.now(),
      customerId: customer.id,
      customerName: customer.name,
      hotelName: selectedHotel.name,
      hotelLocation: selectedHotel.location,
      roomCategory: room.category,
      roomNumber: room.number,
      checkIn,
      checkOut,
      nights,
      guests,
      amount: room.price * nights,
      status: "Confirmed",
      paymentStatus: "Pending"
    };

    setBookings(old => [booking, ...old]);

    setRooms(old =>
      old.map(r =>
        r.id === room.id
          ? { ...r, total: r.total - 1 }
          : r
      )
    );

    setSelectedHotel(null);
    go("Booking History");
    flash("Booking confirmed successfully!");
  }

  // CHECK-IN AND CHECK-OUT

  function updateStatus(id, status) {
    setBookings(old =>
      old.map(b =>
        b.id === id ? { ...b, status } : b
      )
    );

    flash(`Booking updated: ${status}`);
  }

  // UPI PAYMENT

  function pay(booking) {
    setSelectedPaymentBooking(booking);
    setPaymentReference("");
    setPaymentDialog(true);
  }

  function confirmDemoPayment() {
    if (!paymentReference.trim()) {
      flash("Please enter your transaction reference number.");
      return;
    }

    if (!selectedPaymentBooking) return;

    setBookings(old =>
      old.map(b =>
        b.id === selectedPaymentBooking.id
          ? {
              ...b,
              paymentStatus: "Submitted - Demo",
              paymentMethod: "UPI",
              transactionReference: paymentReference
            }
          : b
      )
    );

    setPaymentDialog(false);
    setSelectedPaymentBooking(null);
    setPaymentReference("");

    flash("Demo payment details submitted. Payment is not bank-verified.");
  }

  // CUSTOMER REVIEWS

  function submitReview(e) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const review = {
      id: Date.now(),
      hotelId: Number(form.get("hotelId")),
      name: customer?.name || form.get("name"),
      rating: Number(form.get("rating")),
      comment: form.get("comment")
    };

    setReviews(old => [review, ...old]);

    e.currentTarget.reset();
    flash("Review submitted successfully.");
  }

  // HOTEL CARDS

  function HotelCards({ items }) {
    return (
      <Grid container spacing={3}>
        {items.map(h => (
          <Grid item xs={12} sm={6} md={4} key={h.id}>
            <Card className="hotel-card" elevation={0}>
              <Box sx={{ position: "relative" }}>
                <CardMedia
                  component="img"
                  height="205"
                  image={h.image}
                  alt={h.name}
                />

                <Chip
                  label={h.type}
                  className="image-chip"
                />
              </Box>

              <CardContent>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="h6" fontWeight={800}>
                    {h.name}
                  </Typography>

                  <Stack direction="row" alignItems="center">
                    <Star sx={{ color: "#f5a623", fontSize: 18 }} />
                    <b>{h.rating}</b>
                  </Stack>
                </Stack>

                <Stack
                  direction="row"
                  spacing={0.7}
                  alignItems="center"
                  color="text.secondary"
                  mt={1}
                >
                  <LocationOn fontSize="small" />
                  <Typography variant="body2">
                    {h.location}
                  </Typography>
                </Stack>

                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="end"
                  mt={2}
                >
                  <Box>
                    <Typography
                      variant="h5"
                      color="primary.main"
                      fontWeight={900}
                    >
                      {money(h.price)}
                    </Typography>

                    <Typography variant="caption">
                      Per night
                    </Typography>
                  </Box>

                  <Button
                    variant="contained"
                    onClick={() => startBooking(h)}
                  >
                    Book Now
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}

        {!items.length && (
          <Grid item xs={12}>
            <Alert severity="info">
              No hotels found for this destination. Try another destination.
            </Alert>
          </Grid>
        )}
      </Grid>
    );
  }

  return (
    <Box className="app-shell">

      {/* NAVBAR */}

      <AppBar position="sticky" elevation={0} className="topbar">
        <Toolbar
          sx={{
            maxWidth: 1280,
            width: "100%",
            mx: "auto",
            gap: 2,
            flexWrap: "wrap",
            py: 1
          }}
        >
          <IconButton
            color="inherit"
            onClick={() => setDrawer(true)}
            sx={{ display: { md: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            onClick={() => go("Home")}
            sx={{ cursor: "pointer" }}
          >
            <Avatar sx={{ bgcolor: "white", color: "primary.main" }}>
              <HotelIcon />
            </Avatar>

            <Typography variant="h5" fontWeight={900} color="white">
              Stay<span style={{ color: "#ffcf70" }}>Easy</span>
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{
              ml: "auto",
              display: { xs: "none", md: "flex" },
              flexWrap: "wrap",
              justifyContent: "flex-end"
            }}
          >
            {menuItems.map(([name, icon]) => (
              <Button
                key={name}
                color="inherit"
                size="small"
                variant={page === name ? "contained" : "outlined"}
                startIcon={icon}
                onClick={() => go(name)}
                sx={{
                  borderColor: "rgba(255,255,255,0.45)",
                  bgcolor: page === name ? "rgba(255,255,255,0.2)" : "transparent",
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.2)"
                  }
                }}
              >
                {name === "Booking History" ? "My Bookings" : name}
              </Button>
            ))}
          </Stack>

          {customer ? (
            <>
              <Button
                color="inherit"
                onClick={() => go("Customer Profile")}
              >
                {customer.name}
              </Button>

              <Button
                color="inherit"
                onClick={() => {
                  setCustomer(null);
                  flash("Logged out.");
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                color="inherit"
                startIcon={<Login />}
                onClick={() => setAuth("login")}
              >
                Login
              </Button>

              <Button
                variant="contained"
                color="secondary"
                startIcon={<PersonAdd />}
                onClick={() => setAuth("register")}
              >
                Register
              </Button>
            </>
          )}
        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}

      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
      >
        <Box sx={{ width: 285, p: 2 }}>
          <Typography variant="h5" fontWeight={900} mb={2}>
            StayEasy Menu
          </Typography>

          <List>
            {menuItems.map(([name, icon]) => (
              <ListItemButton
                key={name}
                selected={page === name}
                onClick={() => go(name)}
              >
                {icon}
                <ListItemText sx={{ ml: 2 }} primary={name} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>

      <Container maxWidth="lg" sx={{ py: 2 }}>

        {/* MODULE BUTTON NAVIGATION */}

        <Paper
          elevation={1}
          sx={{
            p: 1.5,
            mb: 2,
            borderRadius: 3
          }}
        >
          <Typography fontWeight={800} mb={1}>
            Explore StayEasy Modules
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            flexWrap="wrap"
          >
            {menuItems.map(([name, icon]) => (
              <Button
                key={name}
                size="small"
                startIcon={icon}
                variant={page === name ? "contained" : "outlined"}
                onClick={() => go(name)}
              >
                {name}
              </Button>
            ))}
          </Stack>
        </Paper>

        {notice && (
          <Alert
            severity="info"
            onClose={() => setNotice("")}
            sx={{ my: 2 }}
          >
            {notice}
          </Alert>
        )}

        {/* HOME */}

        {page === "Home" && (
          <>
            <Box className="hero">
              <Box className="hero-overlay" />

              <Box className="hero-copy">
                <Chip
                  label="YOUR JOURNEY STARTS HERE"
                  color="secondary"
                />

                <Typography
                  variant="h2"
                  fontWeight={900}
                  sx={{ mt: 2, maxWidth: 680 }}
                >
                  Find a stay that feels like home.
                </Typography>

                <Typography
                  variant="h6"
                  sx={{ mt: 2, opacity: 0.9 }}
                >
                  Discover hotels, comfortable rooms and easy booking.
                </Typography>
              </Box>

              <Paper
                className="search-panel"
                elevation={8}
                component="form"
                onSubmit={e => {
                  e.preventDefault();

                  if (!location.trim()) {
                    flash("Please select a destination.");
                    return;
                  }

                  if (!checkIn || !checkOut || checkOut <= checkIn) {
                    flash("Please select valid dates.");
                    return;
                  }

                  if (checkIn < today) {
                    flash("Check-in date cannot be in the past.");
                    return;
                  }

                  go("Availability");
                }}
              >
                <Grid container spacing={2} alignItems="center">

                  <Grid item xs={12} md={3}>
                    <DestinationField />
                  </Grid>

                  <Grid item xs={6} md={2}>
                    {field("Check-in", "checkIn", {
                      type: "date",
                      value: checkIn,
                      onChange: e => setCheckIn(e.target.value),
                      inputProps: { min: today },
                      InputLabelProps: { shrink: true }
                    })}
                  </Grid>

                  <Grid item xs={6} md={2}>
                    {field("Check-out", "checkOut", {
                      type: "date",
                      value: checkOut,
                      onChange: e => setCheckOut(e.target.value),
                      inputProps: { min: checkIn || today },
                      InputLabelProps: { shrink: true }
                    })}
                  </Grid>

                  <Grid item xs={6} md={2}>
                    {field("Guests", "guests", {
                      select: true,
                      value: guests,
                      onChange: e => setGuests(Number(e.target.value))
                    }, [1, 2, 3, 4, 5, 6].map(n => (
                      <MenuItem key={n} value={n}>
                        {n} guests
                      </MenuItem>
                    )))}
                  </Grid>

                  <Grid item xs={6} md={3}>
                    <Button
                      fullWidth
                      type="submit"
                      size="large"
                      variant="contained"
                      startIcon={<Search />}
                    >
                      Search Hotels
                    </Button>
                  </Grid>

                </Grid>
              </Paper>
            </Box>

            {/* NEARBY DESTINATIONS */}

            <Box sx={{ py: 4 }}>
              <Typography color="primary" fontWeight={800}>
                EXPLORE DESTINATIONS
              </Typography>

              <Typography variant="h4" fontWeight={900} mb={1}>
                Popular Places Near You
              </Typography>

              <Typography color="text.secondary" mb={2}>
                Select any place to search for hotels in that destination.
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                useFlexGap
                flexWrap="wrap"
              >
                {nearbyDestinations.map(place => (
                  <Button
                    key={place}
                    variant={location === place ? "contained" : "outlined"}
                    startIcon={<LocationOn />}
                    onClick={() => chooseDestination(place)}
                  >
                    {place.split(",")[0]}
                  </Button>
                ))}
              </Stack>

              <Box sx={{ mt: 3 }}>
                <DestinationField label="Choose Any Destination" />
              </Box>

              <Button
                sx={{ mt: 2 }}
                variant="contained"
                startIcon={<Search />}
                onClick={() => go("Availability")}
                disabled={!location.trim()}
              >
                Explore Selected Destination
              </Button>
            </Box>

            <Box sx={{ py: 4 }}>
              <Typography color="primary" fontWeight={800}>
                EXPLORE PLACES TO STAY
              </Typography>

              <Typography variant="h4" fontWeight={900} mb={3}>
                Featured Hotels
              </Typography>

              <HotelCards items={hotels} />
            </Box>

            <Grid container spacing={2} sx={{ pb: 5 }}>
              {[
                ["Easy Hotel Search", "Find hotels by destination and dates."],
                ["Simple Booking", "Choose your room and confirm your stay."],
                ["Manage Everything", "View bookings, payments and reviews."]
              ].map(([title, desc]) => (
                <Grid item xs={12} md={4} key={title}>
                  <Paper className="feature-card">
                    <Typography variant="h6" fontWeight={800}>
                      {title}
                    </Typography>
                    <Typography color="text.secondary">
                      {desc}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </>
        )}

        {/* AVAILABILITY */}

        {page === "Availability" && (
          <>
            <PageHeading
              title="Find Available Hotels"
              subtitle="Select a destination, dates and number of guests."
            />

            <Paper className="content-paper">
              <Grid container spacing={2} alignItems="center">

                <Grid item xs={12} md={3}>
                  <DestinationField />
                </Grid>

                <Grid item xs={6} md={3}>
                  {field("Check-in", "checkIn", {
                    type: "date",
                    value: checkIn,
                    onChange: e => setCheckIn(e.target.value),
                    InputLabelProps: { shrink: true },
                    inputProps: { min: today }
                  })}
                </Grid>

                <Grid item xs={6} md={3}>
                  {field("Check-out", "checkOut", {
                    type: "date",
                    value: checkOut,
                    onChange: e => setCheckOut(e.target.value),
                    InputLabelProps: { shrink: true },
                    inputProps: { min: checkIn || today }
                  })}
                </Grid>

                <Grid item xs={6} md={2}>
                  {field("Guests", "guests", {
                    select: true,
                    value: guests,
                    onChange: e => setGuests(Number(e.target.value))
                  }, [1, 2, 3, 4, 5, 6].map(n => (
                    <MenuItem key={n} value={n}>
                      {n} guests
                    </MenuItem>
                  )))}
                </Grid>

                <Grid item xs={6} md={1}>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={() => {
                      if (!location.trim()) {
                        flash("Please select a destination.");
                        return;
                      }
                      if (!checkIn || !checkOut || checkOut <= checkIn) {
                        flash("Please select valid dates.");
                        return;
                      }
                      go("Availability");
                      flash("Hotel results updated.");
                    }}
                  >
                    Search
                  </Button>
                </Grid>

              </Grid>

              <Typography fontWeight={700} mt={3} mb={1}>
                Popular destinations
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                useFlexGap
                flexWrap="wrap"
              >
                {nearbyDestinations.map(place => (
                  <Chip
                    key={place}
                    label={place}
                    clickable
                    color={location === place ? "primary" : "default"}
                    onClick={() => setLocation(place)}
                  />
                ))}
              </Stack>
            </Paper>

            <Typography variant="h5" fontWeight={800} my={3}>
              Search Results ({filteredHotels.length})
            </Typography>

            <HotelCards items={filteredHotels} />
          </>
        )}

        {/* CUSTOMER PROFILE */}

        {page === "Customer Profile" && (
          <>
            <PageHeading
              title="Customer Profile"
              subtitle="Your StayEasy account information."
            />

            <Paper className="content-paper">
              {customer ? (
                <Stack spacing={2}>
                  <Avatar
                    sx={{
                      bgcolor: "primary.main",
                      width: 65,
                      height: 65
                    }}
                  >
                    {customer.name[0]?.toUpperCase()}
                  </Avatar>

                  <Typography>
                    <b>Name:</b> {customer.name}
                  </Typography>

                  <Typography>
                    <b>Email:</b> {customer.email}
                  </Typography>

                  <Typography>
                    <b>Phone:</b> {customer.phone || "Not provided"}
                  </Typography>
                </Stack>
              ) : (
                <Alert severity="warning">
                  Please login to view your profile.
                </Alert>
              )}
            </Paper>
          </>
        )}

        {/* HOTEL MANAGEMENT */}

        {page === "Hotel Management" && (
          <>
            <PageHeading
              title="Hotel Management"
              subtitle="Add, edit and manage hotels."
            />

            <Paper
              className="content-paper"
              component="form"
              onSubmit={saveHotel}
            >
              <Grid container spacing={2}>

                <Grid item xs={12} md={4}>
                  {field("Hotel Name", "name", {
                    defaultValue: hotelEdit?.name || "",
                    required: true
                  })}
                </Grid>

                <Grid item xs={12} md={4}>
                  {field("Location", "location", {
                    defaultValue: hotelEdit?.location || "",
                    required: true
                  })}
                </Grid>

                <Grid item xs={6} md={2}>
                  {field("Price", "price", {
                    type: "number",
                    defaultValue: hotelEdit?.price || "",
                    required: true
                  })}
                </Grid>

                <Grid item xs={6} md={2}>
                  {field("Rating", "rating", {
                    type: "number",
                    defaultValue: hotelEdit?.rating || 4.5,
                    inputProps: {
                      min: 1,
                      max: 5,
                      step: 0.1
                    }
                  })}
                </Grid>

                <Grid item xs={12} md={4}>
                  {field("Hotel Type", "type", {
                    select: true,
                    defaultValue: hotelEdit?.type || "Budget"
                  }, ["Budget", "Luxury", "Resort", "Business"].map(type => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  )))}
                </Grid>

                <Grid item xs={12} md={6}>
                  {field("Image URL", "image", {
                    defaultValue: hotelEdit?.image || ""
                  })}
                </Grid>

                <Grid item xs={12}>
                  <Button type="submit" variant="contained">
                    {hotelEdit ? "Update Hotel" : "Add Hotel"}
                  </Button>

                  {hotelEdit && (
                    <Button onClick={() => setHotelEdit(null)}>
                      Cancel
                    </Button>
                  )}
                </Grid>

              </Grid>
            </Paper>

            <TablePaper
              headers={["Hotel", "Location", "Price", "Type", "Actions"]}
              rows={hotels.map(h => [
                h.name,
                h.location,
                money(h.price),
                h.type,
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    onClick={() => setHotelEdit(h)}
                  >
                    Edit
                  </Button>

                  <Button
                    size="small"
                    color="error"
                    onClick={() => deleteHotel(h.id)}
                  >
                    Delete
                  </Button>
                </Stack>
              ])}
            />
          </>
        )}

        {/* ROOM MANAGEMENT */}

        {page === "Room Management" && (
          <>
            <PageHeading
              title="Room Management"
              subtitle="Manage room categories and details."
            />

            <Paper
              className="content-paper"
              component="form"
              onSubmit={saveRoom}
            >
              <Grid container spacing={2}>

                <Grid item xs={12} md={4}>
                  {field("Hotel", "hotelId", {
                    select: true,
                    defaultValue: roomEdit?.hotelId || hotels[0]?.id
                  }, hotels.map(h => (
                    <MenuItem key={h.id} value={h.id}>
                      {h.name}
                    </MenuItem>
                  )))}
                </Grid>

                <Grid item xs={6} md={2}>
                  {field("Category", "category", {
                    select: true,
                    defaultValue: roomEdit?.category || "Standard",
                    required: true
                  }, roomCategories.map(category => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  )))}
                </Grid>

                <Grid item xs={6} md={2}>
                  {field("Room Number", "number", {
                    defaultValue: roomEdit?.number || "",
                    required: true
                  })}
                </Grid>

                <Grid item xs={6} md={2}>
                  {field("Price", "price", {
                    type: "number",
                    defaultValue: roomEdit?.price || "",
                    required: true
                  })}
                </Grid>

                <Grid item xs={6} md={1}>
                  {field("Capacity", "capacity", {
                    type: "number",
                    defaultValue: roomEdit?.capacity || 2,
                    inputProps: { min: 1 }
                  })}
                </Grid>

                <Grid item xs={6} md={1}>
                  {field("Total", "total", {
                    type: "number",
                    defaultValue: roomEdit?.total || 1,
                    inputProps: { min: 1 }
                  })}
                </Grid>

                <Grid item xs={12}>
                  <Button type="submit" variant="contained">
                    {roomEdit ? "Update Room" : "Add Room"}
                  </Button>

                  {roomEdit && (
                    <Button onClick={() => setRoomEdit(null)}>
                      Cancel
                    </Button>
                  )}
                </Grid>

              </Grid>
            </Paper>

            <TablePaper
              headers={[
                "Hotel",
                "Category",
                "Room",
                "Price",
                "Capacity",
                "Total",
                "Actions"
              ]}
              rows={rooms.map(r => [
                hotels.find(h => h.id === r.hotelId)?.name || "Hotel removed",
                r.category,
                r.number,
                money(r.price),
                r.capacity,
                r.total,
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    onClick={() => setRoomEdit(r)}
                  >
                    Edit
                  </Button>

                  <Button
                    size="small"
                    color="error"
                    onClick={() =>
                      setRooms(old => old.filter(x => x.id !== r.id))
                    }
                  >
                    Delete
                  </Button>
                </Stack>
              ])}
            />
          </>
        )}

        {/* BOOKING */}

        {page === "Booking" && selectedHotel && (
          <>
            <PageHeading
              title="Complete Your Booking"
              subtitle="Select your room and confirm your stay."
            />

            <Paper className="content-paper">
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
              >
                <Box
                  component="img"
                  src={selectedHotel.image}
                  alt={selectedHotel.name}
                  sx={{
                    width: { xs: "100%", sm: 220 },
                    height: 140,
                    objectFit: "cover",
                    borderRadius: 3
                  }}
                />

                <Box>
                  <Typography variant="h5" fontWeight={900}>
                    {selectedHotel.name}
                  </Typography>

                  <Typography>
                    {selectedHotel.location}
                  </Typography>

                  <Typography mt={1}>
                    {checkIn} to {checkOut} · {nights} nights · {guests} guests
                  </Typography>
                </Box>
              </Stack>
            </Paper>

            <Paper
              className="content-paper"
              component="form"
              onSubmit={confirmBooking}
            >
              <Typography variant="h6" fontWeight={800} mb={2}>
                Choose Room Category
              </Typography>

              <Stack spacing={1}>
                {rooms
                  .filter(r =>
                    r.hotelId === selectedHotel.id &&
                    r.capacity >= guests &&
                    r.total > 0
                  )
                  .map(r => (
                    <Paper
                      variant="outlined"
                      sx={{ p: 2 }}
                      key={r.id}
                    >
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={2}
                      >
                        <input
                          type="radio"
                          name="roomId"
                          value={r.id}
                          required
                        />

                        <Box sx={{ flex: 1 }}>
                          <b>{r.category}</b>
                          <Typography variant="body2">
                            Room {r.number} · {r.capacity} guests · {r.total} rooms available
                          </Typography>
                        </Box>

                        <Typography fontWeight={900}>
                          {money(r.price)} / night
                        </Typography>
                      </Stack>
                    </Paper>
                  ))}

                {!rooms.some(r =>
                  r.hotelId === selectedHotel.id &&
                  r.capacity >= guests &&
                  r.total > 0
                ) && (
                  <Alert severity="warning">
                    No suitable rooms available for the selected guest count.
                  </Alert>
                )}
              </Stack>

              <Button
                type="submit"
                variant="contained"
                sx={{ mt: 3 }}
              >
                Confirm Booking
              </Button>
            </Paper>
          </>
        )}

        {/* BOOKING HISTORY */}

        {page === "Booking History" && (
          <>
            <PageHeading
              title="My Bookings"
              subtitle="View your current and previous reservations."
            />

            {bookings.filter(
              b => customer && b.customerId === customer.id
            ).length ? (
              <Stack spacing={2}>
                {bookings
                  .filter(b => customer && b.customerId === customer.id)
                  .map(b => (
                    <Paper className="content-paper" key={b.id}>
                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        justifyContent="space-between"
                      >
                        <Box>
                          <Chip
                            color={b.status === "Confirmed" ? "success" : "info"}
                            label={b.status}
                          />

                          <Typography
                            variant="h6"
                            fontWeight={900}
                            mt={1}
                          >
                            {b.hotelName}
                          </Typography>

                          <Typography color="text.secondary">
                            {b.hotelLocation} · {b.roomCategory} · Room {b.roomNumber}
                          </Typography>

                          <Typography color="text.secondary">
                            {b.checkIn} to {b.checkOut} · {b.nights} nights
                          </Typography>

                          <Typography variant="body2">
                            Booking ID: {b.id}
                          </Typography>
                        </Box>

                        <Box>
                          <Typography variant="h5" fontWeight={900}>
                            {money(b.amount)}
                          </Typography>

                          <Typography>
                            Payment: {b.paymentStatus}
                          </Typography>

                          <Button onClick={() => setInvoice(b)}>
                            View Invoice
                          </Button>
                        </Box>
                      </Stack>
                    </Paper>
                  ))}
              </Stack>
            ) : (
              <Alert severity="info">
                {customer
                  ? "No bookings yet. Search hotels and book your stay."
                  : "Please login to view your booking history."}
              </Alert>
            )}
          </>
        )}

        {/* CHECK-IN / CHECK-OUT */}

        {page === "Check-in / Check-out" && (
          <>
            <PageHeading
              title="Check-in & Check-out"
              subtitle="Manage guest arrival and departure."
            />

            <TablePaper
              headers={[
                "Booking ID",
                "Customer",
                "Hotel",
                "Stay",
                "Status",
                "Action"
              ]}
              rows={bookings.map(b => [
                b.id,
                b.customerName,
                b.hotelName,
                `${b.checkIn} - ${b.checkOut}`,
                b.status,
                b.status === "Confirmed" ? (
                  <Button
                    size="small"
                    onClick={() => updateStatus(b.id, "Checked-in")}
                  >
                    Check-in
                  </Button>
                ) : b.status === "Checked-in" ? (
                  <Button
                    size="small"
                    onClick={() => updateStatus(b.id, "Checked-out")}
                  >
                    Check-out
                  </Button>
                ) : "Completed"
              ])}
            />
          </>
        )}

        {/* PAYMENT AND BILLING */}

        {page === "Payment & Billing" && (
          <>
            <PageHeading
              title="Payment & Billing"
              subtitle="Manage booking payments and UPI transactions."
            />

            {bookings.length ? (
              <Stack spacing={2}>
                {bookings.map(b => (
                  <Paper className="content-paper" key={b.id}>
                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      justifyContent="space-between"
                      alignItems="center"
                      gap={2}
                    >
                      <Box>
                        <Typography variant="h6" fontWeight={800}>
                          {b.hotelName}
                        </Typography>

                        <Typography color="text.secondary">
                          Booking #{b.id}
                        </Typography>

                        <Typography>
                          Payment: {b.paymentStatus}
                        </Typography>

                        {b.transactionReference && (
                          <Typography variant="caption" display="block">
                            Reference: {b.transactionReference}
                          </Typography>
                        )}
                      </Box>

                      <Typography variant="h5" fontWeight={900}>
                        {money(b.amount)}
                      </Typography>

                      {b.paymentStatus === "Pending" ? (
                        <Button
                          variant="contained"
                          startIcon={<Payments />}
                          onClick={() => pay(b)}
                        >
                          Pay by UPI
                        </Button>
                      ) : (
                        <Chip
                          color="warning"
                          label={b.paymentStatus}
                        />
                      )}
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            ) : (
              <Alert severity="info">
                No bookings available for payment.
              </Alert>
            )}

            <Alert severity="warning" sx={{ mt: 2 }}>
              Demo mode: submitting a transaction reference does not verify
              payment or confirm receipt of money.
            </Alert>
          </>
        )}

        {/* CUSTOMER REVIEWS */}

        {page === "Customer Reviews" && (
          <>
            <PageHeading
              title="Customer Reviews"
              subtitle="Share your hotel experience."
            />

            <Paper
              className="content-paper"
              component="form"
              onSubmit={submitReview}
            >
              <Grid container spacing={2}>

                <Grid item xs={12} md={4}>
                  {field("Hotel", "hotelId", {
                    select: true,
                    defaultValue: hotels[0]?.id,
                    required: true
                  }, hotels.map(h => (
                    <MenuItem key={h.id} value={h.id}>
                      {h.name}
                    </MenuItem>
                  )))}
                </Grid>

                {!customer && (
                  <Grid item xs={12} md={3}>
                    {field("Your Name", "name", {
                      required: true
                    })}
                  </Grid>
                )}

                <Grid item xs={12} md={3}>
                  {field("Rating", "rating", {
                    select: true,
                    defaultValue: 5
                  }, [5, 4, 3, 2, 1].map(n => (
                    <MenuItem key={n} value={n}>
                      {n} stars
                    </MenuItem>
                  )))}
                </Grid>

                <Grid item xs={12}>
                  {field("Your Review", "comment", {
                    multiline: true,
                    minRows: 3,
                    required: true
                  })}
                </Grid>

                <Grid item xs={12}>
                  <Button type="submit" variant="contained">
                    Submit Review
                  </Button>
                </Grid>

              </Grid>
            </Paper>

            <Grid container spacing={2}>
              {reviews.map(r => (
                <Grid item xs={12} md={6} key={r.id}>
                  <Paper className="content-paper">
                    <Typography fontWeight={800}>
                      {hotels.find(h => h.id === r.hotelId)?.name || "Hotel"}
                    </Typography>

                    <Rating value={r.rating} readOnly />

                    <Typography>
                      {r.comment}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      By {r.name}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>

            {!reviews.length && (
              <Alert severity="info">
                No reviews yet.
              </Alert>
            )}
          </>
        )}

      </Container>

      {/* FOOTER */}

      <Box component="footer" className="footer">
        <Typography variant="h5" fontWeight={900}>
          StayEasy
        </Typography>

        <Typography>
          Find your stay. Enjoy your journey.
        </Typography>

        <Typography variant="caption">
          © 2026 StayEasy Hotel Booking System
        </Typography>
      </Box>

      {/* LOGIN / REGISTER DIALOG */}

      <Dialog
        open={auth === "login" || auth === "register"}
        onClose={() => setAuth("")}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>
          {auth === "register"
            ? "Create Your Account"
            : "Customer Login"}

          <IconButton
            onClick={() => setAuth("")}
            sx={{
              position: "absolute",
              right: 8,
              top: 8
            }}
          >
            <Close />
          </IconButton>
        </DialogTitle>

        <Box component="form" onSubmit={authenticate}>
          <DialogContent>
            <Stack spacing={2}>
              {auth === "register" && (
                <>
                  {field("Full Name", "name", {
                    required: true
                  })}

                  {field("Phone Number", "phone", {
                    required: true
                  })}
                </>
              )}

              {field("Email Address", "email", {
                type: "email",
                required: true
              })}

              {field("Password", "password", {
                type: "password",
                required: true
              })}
            </Stack>
          </DialogContent>

          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setAuth("")}>
              Cancel
            </Button>

            <Button type="submit" variant="contained">
              {auth === "register" ? "Register" : "Login"}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* UPI PAYMENT DIALOG */}

      <Dialog
        open={paymentDialog}
        onClose={() => setPaymentDialog(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          StayEasy UPI Payment

          <IconButton
            onClick={() => setPaymentDialog(false)}
            sx={{
              position: "absolute",
              right: 8,
              top: 8
            }}
          >
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          {selectedPaymentBooking && (
            <Stack spacing={2} alignItems="center">

              <Typography variant="h6" fontWeight={800}>
                Complete Your Payment
              </Typography>

              <Typography color="text.secondary">
                Hotel: {selectedPaymentBooking.hotelName}
              </Typography>

              <Typography color="text.secondary">
                Booking ID: {selectedPaymentBooking.id}
              </Typography>

              <Typography variant="h4" color="primary" fontWeight={900}>
                {money(selectedPaymentBooking.amount)}
              </Typography>

              <Paper
                sx={{
                  p: 2,
                  textAlign: "center",
                  width: "fit-content"
                }}
              >
                {(() => {
                  const upiLink =
                    `upi://pay?pa=${encodeURIComponent(UPI_ID)}` +
                    `&pn=${encodeURIComponent(UPI_NAME)}` +
                    `&am=${selectedPaymentBooking.amount}` +
                    `&cu=INR&tn=${encodeURIComponent(
                      "Hotel Booking " + selectedPaymentBooking.id
                    )}`;

                  const qrUrl =
                    `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiLink)}`;

                  return (
                    <>
                      <Box
                        component="img"
                        src={qrUrl}
                        alt="UPI Payment QR Code"
                        sx={{
                          width: 230,
                          height: 230,
                          display: "block"
                        }}
                      />

                      <Typography fontWeight={700} mt={1}>
                        Scan using any UPI app
                      </Typography>
                    </>
                  );
                })()}
              </Paper>

              <Typography fontWeight={700}>
                UPI ID: {UPI_ID}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                textAlign="center"
              >
                Open Google Pay, PhonePe, Paytm or another UPI app.
                Scan the QR code and complete payment if the UPI ID is valid.
              </Typography>

              <TextField
                label="Transaction Reference / UTR Number"
                fullWidth
                value={paymentReference}
                onChange={e => setPaymentReference(e.target.value)}
                placeholder="Enter transaction reference"
              />

              <Alert severity="warning">
                Demo mode: entering a reference number does not verify
                payment or confirm that money was received.
              </Alert>

            </Stack>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setPaymentDialog(false)}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={confirmDemoPayment}
          >
            Submit Payment Details
          </Button>
        </DialogActions>
      </Dialog>

      {/* INVOICE */}

      <Dialog
        open={Boolean(invoice)}
        onClose={() => setInvoice(null)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>StayEasy Invoice</DialogTitle>

        <DialogContent dividers>
          {invoice && (
            <Stack spacing={1}>
              <Typography>
                <b>Booking ID:</b> {invoice.id}
              </Typography>

              <Typography>
                <b>Customer:</b> {invoice.customerName}
              </Typography>

              <Typography>
                <b>Hotel:</b> {invoice.hotelName}
              </Typography>

              <Typography>
                <b>Location:</b> {invoice.hotelLocation}
              </Typography>

              <Typography>
                <b>Room:</b> {invoice.roomCategory} - {invoice.roomNumber}
              </Typography>

              <Typography>
                <b>Stay:</b> {invoice.checkIn} to {invoice.checkOut}
              </Typography>

              <Typography>
                <b>Nights:</b> {invoice.nights}
              </Typography>

              <Divider />

              <Typography variant="h5" fontWeight={900}>
                Total: {money(invoice.amount)}
              </Typography>

              <Typography>
                Payment: {invoice.paymentStatus}
              </Typography>

              {invoice.transactionReference && (
                <Typography>
                  Reference: {invoice.transactionReference}
                </Typography>
              )}
            </Stack>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => window.print()}>
            Print
          </Button>

          <Button onClick={() => setInvoice(null)}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}
