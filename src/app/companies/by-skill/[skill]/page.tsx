// "use client";

// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import { Container, Typography, Grid, Card, CardContent, Chip, CircularProgress, Box } from "@mui/material";

// export default function CompaniesBySkillPage() {
//   const params = useParams();
//   const skill = params.skill;
//   const [companies, setCompanies] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchCompanies = async () => {
//       try {
//         const res = await fetch(`/api/companies/by-skill/${skill}`);
//         const data = await res.json();
//         setCompanies(Array.isArray(data) ? data : data.items || []);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchCompanies();
//   }, [skill]);

//   if (loading)
//     return (
//       <Box className="min-h-screen flex justify-center items-center">
//         <CircularProgress />
//       </Box>
//     );

//   return (
//     <Container>
//       <Typography variant="h4" gutterBottom>
//         Companies Hiring for <Chip label={skill} color="primary" />
//       </Typography>

//       <Grid container spacing={3}>
//         {companies.map((company, idx) => (
//           <Grid item key={idx} xs={12} sm={6} md={4}>
//             <Card className="shadow-lg rounded-xl hover:scale-105 transition-transform">
//               <CardContent>
//                 <Typography variant="h6">{company.name}</Typography>
//                 <Typography variant="body2" color="textSecondary">
//                   {company.description}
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

import { useEffect, useState } from "react";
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
  Stack,
} from "@mui/material";

export default function CompaniesBySkillPage() {
  const [skill, setSkill] = useState(""); // user input
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCompanies = async (searchSkill: string) => {
    if (!searchSkill.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/companies/by-skill/${encodeURIComponent(searchSkill)}`);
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
    fetchCompanies(skill);
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Find Companies by Skill
      </Typography>

      {/* Search bar */}
      <form onSubmit={handleSearch}>
        <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
          <TextField
            fullWidth
            label="Enter a skill (e.g. DSA, React, System Design)"
            variant="outlined"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          />
          <Button type="submit" variant="contained" color="primary">
            Search
          </Button>
        </Stack>
      </form>

      {/* Loading */}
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
                  {company.hiringCriteria?.skills && (
                    <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap" }}>
                      {company.hiringCriteria.skills.map((s: string) => (
                        <Chip key={s} label={s} size="small" />
                      ))}
                    </Stack>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {!loading && companies.length === 0 && skill && (
        <Typography variant="body2" color="textSecondary">
          No companies found for "{skill}"
        </Typography>
      )}
    </Container>
  );
}
