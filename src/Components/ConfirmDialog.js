import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  TextField,
} from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

const SEVERITY = {
  normal: { color: "#0284c7", bg: "#e0f2fe", Icon: InfoOutlinedIcon },
  moderate: { color: "#d97706", bg: "#fef3c7", Icon: WarningAmberRoundedIcon },
  critical: { color: "#d32f2f", bg: "#fee2e2", Icon: ErrorOutlineIcon },
};

const ConfirmDialog = ({
  open,
  severity = "normal",
  title = "Confirm",
  message = "Are you sure?",
  confirmText = "Yes",
  cancelText = "No",
  remark = false,
  remarkLabel = "Remarks",
  onConfirm,
  onClose,
}) => {
  const s = SEVERITY[severity] || SEVERITY.normal;
  const { Icon } = s;
  const [remarkText, setRemarkText] = useState("");

  useEffect(() => {
    if (!open) setRemarkText("");
  }, [open]);

  const remarkMissing = remark && !remarkText.trim();

  return (
    <Dialog
      open={Boolean(open)}
      onClose={onClose}
      PaperProps={{
        style: {
          borderRadius: 12,
          width: 320,
          margin: 16,
          borderTop: `3px solid ${s.color}`,
        },
      }}
    >
      <DialogContent style={{ textAlign: "center", padding: "14px 16px 6px" }}>
        <div
          style={{
            width: 36,
            height: 36,
            margin: "0 auto 6px",
            borderRadius: "50%",
            background: s.bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon style={{ color: s.color, fontSize: 22 }} />
        </div>
        <Typography
          style={{
            fontWeight: 700,
            fontSize: 15,
            color: s.color,
            lineHeight: 1.3,
          }}
        >
          {title}
        </Typography>
        <Typography
          style={{
            marginTop: 2,
            fontSize: 12.5,
            color: "#475569",
            lineHeight: 1.4,
          }}
        >
          {message}
        </Typography>
        {remark && (
          <TextField
            value={remarkText}
            onChange={(e) => setRemarkText(e.target.value)}
            label={remarkLabel}
            required
            multiline
            minRows={2}
            size="small"
            fullWidth
            autoFocus
            style={{ marginTop: 10 }}
            inputProps={{ maxLength: 250 }}
          />
        )}
      </DialogContent>
      <DialogActions
        style={{ justifyContent: "center", padding: "6px 16px 12px", gap: 8 }}
      >
        <Button
          variant="outlined"
          size="small"
          onClick={onClose}
          style={{
            textTransform: "none",
            color: "#475569",
            borderColor: "#cbd5e1",
            minWidth: 64,
            padding: "2px 10px",
            fontSize: 12,
          }}
        >
          {cancelText}
        </Button>
        <Button
          variant="contained"
          size="small"
          onClick={() => onConfirm?.(remark ? remarkText.trim() : undefined)}
          disabled={remarkMissing}
          style={{
            textTransform: "none",
            background: remarkMissing ? "#cbd5e1" : s.color,
            fontWeight: 600,
            minWidth: 64,
            padding: "2px 10px",
            fontSize: 12,
            boxShadow: "none",
          }}
        >
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
