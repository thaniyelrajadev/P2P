import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  Typography,
  Divider,
} from "@mui/material";

const Row = ({ label, value }) => (
  <>
    <Grid item xs={5}>
      <Typography fontWeight={600}>{label}</Typography>
    </Grid>

    <Grid item xs={7}>
      <Typography>{value || "-"}</Typography>
    </Grid>
  </>
);

const ReelDetailsDialog = ({ open, onClose, reel }) => {
  if (!reel) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>
        Child Reel Details
      </DialogTitle>

      <Divider />

      <DialogContent>

        <Grid container spacing={2} mt={1}>

          <Row label="MA Number" value={reel.maNo} />
          <Row label="Set Number" value={reel.setNo} />

          <Row label="Child Reel" value={reel.childReel} />
          <Row label="Product" value={reel.product} />

          <Row label="GSM" value={reel.gsm} />
          <Row label="Size A" value={reel.sizeA} />

          <Row label="Size B" value={reel.sizeB} />
          <Row label="Grain" value={reel.grain} />

          <Row label="Reel Weight" value={reel.reelWeight} />
          <Row label="Deckle" value={reel.deckle} />

          <Row label="Order Number" value={reel.orderNumber} />

        </Grid>

      </DialogContent>

      <Divider />

      <DialogActions>

        <Button
          variant="contained"
          onClick={onClose}
        >
          Close
        </Button>

      </DialogActions>

    </Dialog>
  );
};

export default ReelDetailsDialog;