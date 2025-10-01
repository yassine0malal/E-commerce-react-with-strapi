import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Dialog,
  IconButton,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import AddShoppingCartOutlinedIcon from "@mui/icons-material/AddShoppingCartOutlined";
import Rating from "@mui/material/Rating";
import { Close } from "@mui/icons-material";
import ProductDetails from "./ProductDetails";
import { useGetproductByNameQuery } from "../../Redux/product";

export default function Main() {

  const handleAlignment = (event, newValue) => {
    setMyData(newValue)
  };

  const theme = useTheme();
    const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  
  const allProductApi = "products?populate=*";
  const menCategory = "products?populate=*&filters[Category][$eq]=men";
  const womenCategory = "products?populate=*&filters[Category][$eq]=women";
  
  const [myData,setMyData]=useState(allProductApi)

 
    const { data,error,isLoading } = useGetproductByNameQuery(myData)

    // if(data)
    // console.log(data.data)

    if(isLoading){
      return(
        <Typography variant="h6">
          LOADING................
        </Typography>
      )
    }
    if(error){
      return(
        <Typography variant="h6">
          {error.
// @ts-ignore
          message}
        </Typography>
      )
    }
    if(data){
       return (
    <Container sx={{ my: 9 }}>
      <Stack
        flexWrap={"wrap"}
        gap={3}
        direction={"row"}
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Box>
          <Typography variant="h6">Selected Products</Typography>
          <Typography fontWeight={300} variant="body1">
            All our new arrivals in a exclusive brand selection
          </Typography>
        </Box>
        <Box>
          <ToggleButtonGroup
            value={myData}
            exclusive
            onChange={handleAlignment}
            aria-label="text alignment"
            sx={{
              ".Mui-selected": {
                border: "1px solid rgba(233,69,96,0.5) !important",
                color: "#e94560",
                backgroundColor: "initial",
              },
            }}
          >
            <ToggleButton
              sx={{ color: theme.palette.text.primary }}
              className="myButton"
              color="error"
              value={allProductApi}
              aria-label="left aligned"
            >
              All Products
            </ToggleButton>
            <ToggleButton
              sx={{ color: theme.palette.text.primary, mx: "16px !important" }}
              className="myButton"
              value={menCategory}
              aria-label="centered"
            >
              Men Category
            </ToggleButton>
            <ToggleButton
              sx={{ color: theme.palette.text.primary }}
              className="myButton"
              value={womenCategory}
              aria-label="right aligned"
            >
              Women Category
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Stack>

      <Stack direction={"row"} flexWrap={"wrap"} justifyContent={"space-between"}>
        {data.data.map((item)=>{
            return (
                <Card key={item} sx={{ maxWidth: 333, mt: 6 ,":hover .MuiCardMedia-root":{scale:"1.1",transition:"0.35s",rotate:"1deg"}}}>
          <CardMedia
            sx={{ height: 277 }}
            // @ts-ignore
            image={`${item.productImg[0].url}`}
            title="green iguana"
          />
          <CardContent>
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              alignItems={"center"}
            >
              <Typography gutterBottom variant="h6" component="div">
                {item.productTitle}  
              </Typography>
              <Typography variant="subtitle1" sx={{}}>
                {item.productPrice}
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {item.productDescription}
            </Typography>
          </CardContent>

          <CardActions sx={{ justifyContent: "space-between" }}>
            <Button onClick={handleClickOpen} sx={{ textTransform: "capitalize" }} size="large">
              <AddShoppingCartOutlinedIcon  sx={{ mr: 1 }} fontSize="small" />
              Add to cart
            </Button>
            <Button size="small">
              <Rating precision={0.1} name="read-only" value={item.productRating} readOnly />
            </Button>
          </CardActions>
        </Card>
            )
        })}
      </Stack>


      <Dialog
      sx={{".MuiPaper-root":{minWidth:555}}}
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <IconButton
            sx={{
              ":hover": { color: "red", rotate: "180deg", transition: "0.3s" },
              position: "absolute",
              top: 0,
              right: 0,
            }}
          >
            <Close onClick={handleClose} />
          </IconButton> 
          <ProductDetails/>
      </Dialog>
    </Container>
  );
    }
 
}
