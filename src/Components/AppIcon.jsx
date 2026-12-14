import React from 'react';
import {CardMedia} from "@mui/material";
import appIcon from "../Assets/NoFacebookIcon.webp";

function AppIcon(props) {
    return (
        <CardMedia
            image={appIcon}
            sx={{ height: props.size , width: props.size }}
        />
    );
}

export default AppIcon;