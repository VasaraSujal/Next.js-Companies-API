"use client";

import { useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  CircularProgress,
  Alert,
} from "@mui/material";

export default function CompaniesByHeadcountRangePage() {
  const [min, setMin] = useState<number>(0);
  const [max, setMax] = useState<number>(1000);
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleSearch = async () => {
    // validate range
    if (min > max) {
      setError("Min cannot be greater than Max");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch(
        `/api/companies/headcount-range?min=${min}&max=${max}`
      );
      const data = await res.json();
      setCompanies(Array.isArray(data) ? data : data.items || []);
    } catch (err) {
      console.error(err);
      setCompanies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Companies by Headcount Range
      </Typography>

      {/* Input fields */}
      <Box display="flex" gap={2} mb={4}>
        <TextField
          type="number"
          label="Min"
          value={min}
          onChange={(e) => setMin(Number(e.target.value))}
        />
        <TextField
          type="number"
          label="Max"
          value={max}
          onChange={(e) => setMax(Number(e.target.value))}
        />
        <Button variant="contained" onClick={handleSearch}>
          Search
        </Button>
      </Box>

      {/* Error handling */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Loading state */}
      {loading ? (
        <Box className="flex justify-center items-center min-h-[200px]">
          <CircularProgress />
        </Box>
      ) : (
        <>
          {/* Results */}
          <Grid container spacing={3}>
            {companies.map((company, idx) => (
              <Grid item key={idx} xs={12} sm={6} md={4}>
                <Card className="shadow-lg rounded-xl hover:scale-105 transition-transform">
                  <CardContent>
                    <Typography variant="h6">{company.name}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {company.description || "No description available"}
                    </Typography>
                    <Typography variant="body2">
                      Headcount: {company.headcount ?? "N/A"}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* No results */}
          {companies.length === 0 && !loading && !error && (
            <Typography
              variant="body2"
              color="textSecondary"
              sx={{ mt: 3 }}
            >
              No companies found in range {min} - {max}.
            </Typography>
          )}
        </>
      )}
    </Container>
  );
}
