"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, Typography, Grid, CircularProgress, Button, Box } from "@mui/material";
import { useRouter } from "next/navigation";

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await fetch("/api/companies");
        const data = await res.json();
        setCompanies(Array.isArray(data) ? data : data.items || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  if (loading)
    return (
      <Box className="min-h-screen flex justify-center items-center">
        <CircularProgress />
      </Box>
    );

  return (
    <div className="min-h-screen p-8">
      <Typography variant="h4" gutterBottom>
        All Companies
      </Typography>

      <Grid container spacing={3}>
        {companies.map((company, index) => (
          <Grid item key={index} xs={12} sm={6} md={4}>
            <Card className="shadow-lg rounded-xl hover:scale-105 transition-transform">
              <CardContent>
                <Typography variant="h6" className="font-semibold mb-2">
                  {company.name}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {company.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box className="flex justify-center mt-8">
        <Button
          variant="contained"
          color="primary"
          onClick={() => router.push("/companies/count")}
          className="rounded-xl px-6"
        >
          View Total Companies
        </Button>
      </Box>
    </div>
  );
}
