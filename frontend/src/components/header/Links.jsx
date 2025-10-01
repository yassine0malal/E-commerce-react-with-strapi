import { ExpandMore, KeyboardArrowRightOutlined } from "@mui/icons-material";
import { Box, Paper, Typography } from "@mui/material";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";

// eslint-disable-next-line react/prop-types
export default function Links({title}) {
  return (
    <div>
      <Box
        className=""
        sx={{
          display: "flex",
          position: "relative",
          cursor: "pointer",
          ":hover .show-when-hover": { display: "block" },
          ":hover":{cursor:"pointer"}
        }}
      >
        <Typography variant="body1">{title}</Typography>
        <ExpandMore />

        <Box
          className=" show-when-hover "
          sx={{
            position: "absolute",
            minWidth: "170px",
            transform: "translateX(-50%)",
            left: "50%",
            top: "100%",
            display: "none",
            zIndex:2 
          }}
        >
          <Paper sx={{ mt: 2  }} className="">
            <nav aria-label="secondary mailbox folders">
              <List>
                <ListItem disablePadding>
                  <ListItemButton
                    sx={{
                      display: "flex",
                      p: 0,
                      px: 1.5,
                    }}
                  >
                    <ListItemText
                      sx={{
                        "& MuiTypography-root": {
                          fontSize: "15px",
                          fontWeight: 300,
                        },
                      }}
                      primary="Dashboard"
                    />
                    <Box flexGrow={1} />
                  </ListItemButton>
                </ListItem>

                <ListItem sx={{position:"relative",":hover .sub-link":{display:"block"}}} disablePadding>
                  <ListItemButton
                    sx={{
                      display: "flex",
                      р: 0,
                      px: 1.5,
                    }}
                  >
                    <ListItemText
                      sx={{
                        "&.MuiTypography-root": {
                          fontSize: "15px",
                          fontWeight: 300,
                        },
                      }}
                      primary="products"
                    />
                    <Box flexGrow={1} />
                    <KeyboardArrowRightOutlined fontSize="small" />
                  </ListItemButton>

<Box className="sub-link " display={"none"} sx={{position:"absolute", top:0,left:"100%"}}>
       <Paper sx={{ml:1,minWidth:150}}>
         <nav aria-label="secondary mailbox folders">
             <List>
               
               <ListItem disablePadding>
                 <ListItemButton component="a" href="#simple-list">
                   <ListItemText primary="Add product" />
                 </ListItemButton>
               </ListItem>
               <ListItem disablePadding>
                 <ListItemButton component="a" href="#simple-list">
                   <ListItemText primary="Edit product" />
                 </ListItemButton>
               </ListItem>
             </List>
           </nav>
       </Paper>
</Box>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton
                    sx={{
                      display: "flex",
                      p: 0,
                      px: 1.5,
                    }}
                  >
                    <ListItemText
                      sx={{
                        "& MuiTypography-root": {
                          fontSize: "15px",
                          fontWeight: 300,
                        },
                      }}
                      primary="Orders"
                    />
                    <Box flexGrow={1} />
                  </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                  <ListItemButton
                    sx={{
                      display: "flex",
                      p: 0,
                      px: 1.5,
                    }}
                  >
                    <ListItemText
                      sx={{
                        "& MuiTypography-root": {
                          fontSize: "15px",
                          fontWeight: 300,
                        },
                      }}
                      primary="Profile"
                    />
                    <Box flexGrow={1} />
                  </ListItemButton>
                </ListItem>
              </List>
            </nav>
          </Paper>
        </Box>
      </Box>
    </div>
  );
}
