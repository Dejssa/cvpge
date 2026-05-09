import { common, grey } from "@mui/material/colors"

const sx = {
  link: (hasLink, current) => ({
    'color': common.white,
    'textDecoration': 'none',
    ...hasLink && {
      ':hover': {
        color: grey[400],
      },
    },
    ...current && {
      border: '2px white solid',
      borderRadius: 2,
      px: 2,
    },
  }),
  container: {
    overflow: 'auto',
    pt: 8,
    pb: 2,
    spacing: 2,
    justifyContent: "space-between",
    alignItems: "center",
  },
}

export default sx