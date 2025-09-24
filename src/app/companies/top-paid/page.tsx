// "use client";

// import { useEffect, useState } from "react";
// import { Container, Grid, Card, CardHeader, CardContent, Typography, Chip, CircularProgress, Box } from "@mui/material";

// interface Company {
//   name: string;
//   location: string;
//   baseSalary: number;
// }

// export default function TopPaidCompaniesPage() {
//   const [companies, setCompanies] = useState<Company[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchTopPaid = async () => {
//       try {
//         const res = await fetch("/api/companies/top-paid?limit=5");
//         const data = await res.json();
//         setCompanies(Array.isArray(data) ? data : data.items || []);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTopPaid();
//   }, []);

//   if (loading)
//     return (
//       <Box className="min-h-screen flex justify-center items-center">
//         <CircularProgress />
//       </Box>
//     );

//   return (
//     <Container>
//       <Typography variant="h4" gutterBottom>
//         Top Paid Companies
//       </Typography>

//       <Grid container spacing={3}>
//         {companies.map((company, index) => (
//           <Grid item xs={12} sm={6} md={4} key={index}>
//             <Card className="shadow-lg rounded-xl hover:scale-105 transition-transform">
//               <CardHeader
//                 title={company.name}
//                 subheader={company.location}
//                 action={
//                   index === 0 && <Chip label="Top Paid" color="secondary" />
//                 }
//               />
//               <CardContent>
//                 <Typography variant="body2" color="textSecondary">
//                   Base Salary: ₹{company.baseSalary ? company.baseSalary.toLocaleString() : "N/A"}
//                 </Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </Container>
//   );
// }


"use client";

import React, { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Card,
  CardHeader,
  CardContent,
  Typography,
  Chip,
  CircularProgress,
  Box,
  Stack,
  Divider,
} from "@mui/material";

interface SalaryBand {
  base?: number;
  bonus?: number;
  stock?: number;
}

interface HiringCriteria {
  cgpa?: number;
  skills?: string[];
  experience?: string;
}

interface InterviewRound {
  round: number;
  type: string;
}

interface Company {
  name: string;
  location?: string;
  salaryBand?: SalaryBand;
  hiringCriteria?: HiringCriteria;
  interviewRounds?: InterviewRound[];
  benefits?: string[];
  headcount?: number;
  // keep a fallback in case API used baseSalary field
  baseSalary?: number;
}

export default function TopPaidCompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopPaid = async () => {
      try {
        const res = await fetch("/api/companies/top-paid?limit=5");
        if (!res.ok) throw new Error("Failed to fetch top paid companies");
        const data = await res.json();

        // normalize different shapes (array | { items: [...] } | single object)
        let items: any[] = [];
        if (Array.isArray(data)) items = data;
        else if (Array.isArray(data?.items)) items = data.items;
        else if (data) items = [data];

        const normalized: Company[] = items.map((raw: any) => ({
          name: raw.name ?? raw.companyName ?? "Unknown",
          location: raw.location ?? raw.city ?? "",
          salaryBand:
            raw.salaryBand ??
            (raw.baseSalary || raw.bonus || raw.stock
              ? {
                  base: raw.baseSalary ?? raw.base,
                  bonus: raw.bonus,
                  stock: raw.stock,
                }
              : undefined),
          hiringCriteria: raw.hiringCriteria,
          interviewRounds: raw.interviewRounds,
          benefits: raw.benefits,
          headcount: raw.headcount ?? raw.employeesCount ?? undefined,
          baseSalary: raw.baseSalary, // keep in case other code uses it
        }));

        setCompanies(normalized);
      } catch (err) {
        console.error(err);
        setCompanies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTopPaid();
  }, []);

  const formatLPA = (n?: number) =>
    typeof n === "number"
      ? `${n.toLocaleString(undefined, { maximumFractionDigits: 2 })} LPA`
      : "N/A";

  if (loading) {
    return (
      <Box className="min-h-screen flex justify-center items-center">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Top Paid Companies
      </Typography>

      <Grid container spacing={3}>
        {companies.map((company, index) => {
          const base = company.salaryBand?.base ?? company.baseSalary;
          const bonus = company.salaryBand?.bonus;
          const stock = company.salaryBand?.stock;
          const total =
            [base, bonus, stock].filter((n) => typeof n === "number").reduce((a, b) => a + (b || 0), 0) ||
            undefined;

          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={company.name + index}>
              <Card className="shadow-lg rounded-xl hover:scale-105 transition-transform">
                <CardHeader
                  title={
                    <Typography variant="h6" component="div">
                      {company.name}
                    </Typography>
                  }
                  subheader={
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      {company.location || "Location N/A"}
                    </Typography>
                  }
                  action={
                    index === 0 ? (
                      <Chip
                        label="Top Paid"
                        color="secondary"
                        size="small"
                        sx={{ ml: 1, borderRadius: "999px", fontWeight: 600 }}
                      />
                    ) : null
                  }
                />

                <CardContent>
                  <Stack spacing={1}>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      <strong>Base:</strong> {formatLPA(base)}
                    </Typography>

                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      <strong>Bonus:</strong> {bonus !== undefined ? formatLPA(bonus) : "N/A"}
                    </Typography>

                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      <strong>Stock:</strong> {stock !== undefined ? formatLPA(stock) : "N/A"}
                    </Typography>

                    {total !== undefined && (
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        <strong>Estimated Total Comp:</strong>{" "}
                        {formatLPA(total)}
                      </Typography>
                    )}

                    <Divider sx={{ my: 1 }} />

                    {/* Hiring criteria */}
                    {company.hiringCriteria && (
                      <>
                        <Typography variant="subtitle2">Hiring Criteria</Typography>
                        <Typography variant="body2" sx={{ color: "text.secondary" }}>
                          CGPA: {company.hiringCriteria.cgpa ?? "N/A"} • Experience:{" "}
                          {company.hiringCriteria.experience ?? "N/A"}
                        </Typography>

                        <Stack direction="row" spacing={1} sx={{ pt: 1, flexWrap: "wrap" }}>
                          {(company.hiringCriteria.skills ?? []).map((skill) => (
                            <Chip key={skill} label={skill} size="small" />
                          ))}
                        </Stack>
                        <Divider sx={{ my: 1 }} />
                      </>
                    )}

                    {/* Interview rounds */}
                    {company.interviewRounds && company.interviewRounds.length > 0 && (
                      <>
                        <Typography variant="subtitle2">
                          Interview Rounds ({company.interviewRounds.length})
                        </Typography>
                        <Stack direction="row" spacing={1} sx={{ pt: 1, flexWrap: "wrap" }}>
                          {company.interviewRounds.map((r) => (
                            <Chip key={r.round} label={r.type} size="small" />
                          ))}
                        </Stack>

                        <Divider sx={{ my: 1 }} />
                      </>
                    )}

                    {/* Benefits */}
                    {company.benefits && company.benefits.length > 0 && (
                      <>
                        <Typography variant="subtitle2">Benefits</Typography>
                        <Stack direction="row" spacing={1} sx={{ pt: 1, flexWrap: "wrap" }}>
                          {company.benefits.map((b) => (
                            <Chip key={b} label={b} size="small" />
                          ))}
                        </Stack>
                        <Divider sx={{ my: 1 }} />
                      </>
                    )}

                    {/* Headcount */}
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      <strong>Headcount:</strong> {company.headcount ?? "N/A"}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
}
