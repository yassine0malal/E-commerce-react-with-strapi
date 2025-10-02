/* eslint-disable react/prop-types */
import { AddShoppingCartOutlined } from "@mui/icons-material";
import { Box, Button, Stack, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import { useState } from "react";

export default function ProductDetails({clickProduct}) {
  console.log(clickProduct)
  const [selectedImg,setSelectedImg] =useState(0);

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2.5, flexDirection:{xs:"column", sm:"row"}}}>
      <Box sx={{display:"flex"}}>
        <img width={360} src={clickProduct.productImg[selectedImg].url} alt="" />
      </Box>
      <Box sx={{ py:2,textAlign:{xs:"center",sm:"left"}}}>
        <Typography variant="h5">{clickProduct.productTitle}</Typography>

        <Typography
          my={0.4}
          fontSize={"22px"}
          color="crimson"
          variant="subtitle1"
        >
          ${clickProduct.productPrice}
        </Typography>
        <Typography variant="body1">
          {clickProduct.productDescription}
        </Typography>
        <Stack sx={{justifyContent:{xs:"center",sm:"left"}}} direction={"row"} gap={1} my={2}>





<ToggleButtonGroup
      value={selectedImg}
      exclusive
      aria-label="text alignment"
      sx={{ ".Mui-selected": {
                  border: "1px solid royalblue !important",
                  borderRadius: "5px !important",
                  opacity:"1",
                  backgroundColor: "initial",
                }}}
    >

             {clickProduct.productImg.map((item,index) => {

            return (  


              <ToggleButton sx={{
                                width:"110px",
                                height:"110px",
                                mx: 1,
                                p: "0",
                                opacity: "0.5",
                          }} key={item.id} value={index} aria-label="left aligned">
                          <img
                            onClick={()=>{
                              setSelectedImg(index)
                            }}
                              style={{ borderRadius: 3 }}
                              width={"100%"}
                              height={"100%"}
                             
                              src={item.url}
                              alt=""
                            />
      </ToggleButton>
              
            );
          })}
          </ToggleButtonGroup>
        </Stack>

        <Button sx={{ mb:{xs:1,sm:0}, justifyContent:{xs:"center",sm:"left"}, textTransform: "capitalize" }} variant="contained">
          <AddShoppingCartOutlined sx={{ mr: 1 }} fontSize="small" />
          Buy now
        </Button>
      </Box>
    </Box>
  );
}
