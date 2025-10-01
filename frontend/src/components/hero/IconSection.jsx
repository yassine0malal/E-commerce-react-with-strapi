import { Box, Container, Divider, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'

import ElectricBoltIcon from "@mui/icons-material/ElectricBolt"
import CreditScoreOutlinedIcon from "@mui/icons-material/CreditScoreOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import AccessAlamOutlinedIcon from "@mui/icons-material/AccessAlarmOutlined";

export default function IconSection() {
    const theme = useTheme();
  return (
    <Container  sx={{ mt:3,bgcolor: theme.palette.mode === "dark"?"#000":"#fff"}}>
        <Stack  divider={ useMediaQuery('(min-width:600px)') ? <Divider orientation="vertical" flexItem /> : null} alignItems={"center"} direction={"row"}  sx={{flexWrap:"wrap"}}>
            <MyBox icon={<ElectricBoltIcon fontSize='large' />} title={"Fast Delivery"} subTitle={"Start from $10"}/>
            <MyBox icon={<WorkspacePremiumOutlinedIcon fontSize='large' />} title={"Money Guarantee"} subTitle={"7 Days Back"}/>
            <MyBox icon={<AccessAlamOutlinedIcon fontSize='large' />} title={"365 Days"} subTitle={"For free return"}/>
            <MyBox icon={<CreditScoreOutlinedIcon  fontSize='large'/>} title={"Payment"} subTitle={"Secure system"}/>
        </Stack>
    </Container>
  )
}


// eslint-disable-next-line react/prop-types
const MyBox = ({icon, title, subTitle}) =>{
    const theme = useTheme();
  return (
    <Box flexGrow={1}   sx={{width:200, display:"flex",alignItems:"center",gap:3,
     justifyContent:useMediaQuery('(min-width:600px)')?"center":"left",py:1.6}}>
      {icon}
      <Box>
         <Typography variant='body1'>
        {title}
      </Typography>
      <Typography 
      sx={{fontWeight:300 , color:theme.palette.text.secondary}}
      variant='body1'
      >
        {subTitle}
      </Typography>
      </Box>
     
    </Box>
  )
}

