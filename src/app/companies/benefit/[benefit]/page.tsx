"use client";

import { useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Box,
  TextField,
  Button,
} from "@mui/material";

export default function CompaniesByBenefitPage() {
  const [benefit, setBenefit] = useState<string>("");
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!benefit.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/companies/benefit/${benefit}`);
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
        Search Companies by Benefit
      </Typography>

      {/* Search input */}
      <Box display="flex" gap={2} mb={4}>
        <TextField
          label="Enter a benefit (e.g., Health Insurance)"
          value={benefit}
          onChange={(e) => setBenefit(e.target.value)}
          fullWidth
        />
        <Button variant="contained" onClick={handleSearch}>
          Search
        </Button>
      </Box>

      {/* Loading */}
      {loading && (
        <Box className="min-h-[200px] flex justify-center items-center">
          <CircularProgress />
        </Box>
      )}

      {/* Results */}
      {!loading && companies.length > 0 && (
        <>
          <Typography variant="h6" gutterBottom>
            Companies offering <Chip label={benefit} color="primary" />
          </Typography>

          <Grid container spacing={3}>
            {companies.map((company, idx) => (
              <Grid item key={idx} xs={12} sm={6} md={4}>
                <Card className="shadow-lg rounded-xl hover:scale-105 transition-transform">
                  <CardContent>
                    <Typography variant="h6">{company.name}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {company.description || "No description available"}
                    </Typography>
                    <Box mt={1} display="flex" flexWrap="wrap" gap={0.5}>
                      {company.benefits?.map((b: string, i: number) => (
                        <Chip key={i} label={b} size="small" />
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </>
      )}

      {/* No results */}
      {!loading && searched && companies.length === 0 && (
        <Typography variant="body2" color="textSecondary">
          No companies found offering "{benefit}".
        </Typography>
      )}
    </Container>
  );
}
