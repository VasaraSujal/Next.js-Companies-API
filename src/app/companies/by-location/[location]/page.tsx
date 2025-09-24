"use client";

import { useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Box,
  TextField,
  Button,
  Stack,
} from "@mui/material";

export default function CompaniesByLocationPage() {
  const [location, setLocation] = useState(""); // user input
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCompanies = async (searchLocation: string) => {
    if (!searchLocation.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/companies/by-location/${encodeURIComponent(searchLocation)}`);
      const data = await res.json();
      setCompanies(Array.isArray(data) ? data : data.items || []);
    } catch (err) {
      console.error(err);
      setCompanies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCompanies(location);
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Find Companies by Location
      </Typography>

      {/* Search bar */}
      <form onSubmit={handleSearch}>
        <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
          <TextField
            fullWidth
            label="Enter a location (e.g. Bangalore, Hyderabad, Pune)"
            variant="outlined"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <Button type="submit" variant="contained" color="primary">
            Search
          </Button>
        </Stack>
      </form>

      {/* Loading state */}
      {loading && (
        <Box className="min-h-[200px] flex justify-center items-center">
          <CircularProgress />
        </Box>
      )}

      {/* Results */}
      {!loading && companies.length > 0 && (
        <Grid container spacing={3}>
          {companies.map((company, idx) => (
            <Grid item key={idx} xs={12} sm={6} md={4}>
              <Card className="shadow-lg rounded-xl hover:scale-105 transition-transform">
                <CardContent>
                  <Typography variant="h6">{company.name}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {company.description || "No description available"}
                  </Typography>
                  {company.location && (
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      Location: {company.location}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {!loading && companies.length === 0 && location && (
        <Typography variant="body2" color="textSecondary">
          No companies found in "{location}"
        </Typography>
      )}
    </Container>
  );
}
