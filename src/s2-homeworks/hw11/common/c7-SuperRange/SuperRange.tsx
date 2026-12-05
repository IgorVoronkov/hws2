import { Slider, SliderProps } from "@mui/material";

const SuperRange = (props: SliderProps) => {
  return (
    <Slider
      sx={{
        width: 147,
        height: 4,
        color: "#00cc22",
        "& .MuiSlider-rail": {
          height: 4,
          borderRadius: "10px",
          backgroundColor: "#8b8b8b",
          opacity: 1,
        },
        "& .MuiSlider-track": {
          height: 4,
          border: "none",
          borderRadius: "10px",
        },
        "& .MuiSlider-thumb": {
          width: 18,
          height: 18,
          backgroundColor: "#ffffff",
          border: "1px solid currentColor",
          boxShadow: "none",
          "&::before": {
            width: 6,
            height: 6,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            backgroundColor: "currentColor",
            boxShadow: "0 0 2px rgba(29, 33, 38, 0.1)",
          },
          "&:hover, &.Mui-focusVisible": {
            boxShadow: "0 0 0 8px rgba(0, 204, 34, 0.16)",
          },
          "&.Mui-active": {
            boxShadow: "0 0 0 14px rgba(0, 204, 34, 0.16)",
          },
        },
      }}
      {...props} // отдаём слайдеру пропсы если они есть (value например там внутри)
    />
  );
};

export default SuperRange;
