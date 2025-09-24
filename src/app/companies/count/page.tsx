"use client";

import { useEffect, useState } from "react";
import { Container, Paper, Typography, Box, CircularProgress } from "@mui/material";

export default function CompaniesCountPage() {
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch("/api/companies/count");
        const data = await res.json();
        setCount(data.total); // matches your API
      } catch (err) {
        console.error(err);
        setCount(0);
      } finally {
        setLoading(false);
      }
    };

    fetchCount();
  }, []);

  if (loading)
    return (
      <Box className="min-h-screen flex justify-center items-center">
        <CircularProgress />
      </Box>
    );

  return (
    <Container maxWidth="sm" className="min-h-screen flex items-center justify-center">
      <Paper elevation={6} style={{ padding: "2rem", textAlign: "center" }}>
        <Typography variant="h5" gutterBottom>
          Total Companies
        </Typography>
        <Typography variant="h6">
          {count !== null
            ? `We have ${count} ${count === 1 ? "company" : "companies"} in our database.`
            : "Unable to fetch companies count."}
        </Typography>
      </Paper>
    </Container>
  );
}
