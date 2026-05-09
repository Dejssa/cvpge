import { common } from '@mui/material/colors'

const sx = {
  container: {
    pt: 8
  },
  sectionExperience: {
    rowGap: 6
  },
  content: {
    mb: 8,
  },
  section: (isBlack = true) => ({
    py: 8,
    backgroundColor: isBlack ? common.black : common.white,
    color: isBlack ? common.white : common.black,
  }),
  sectionCompanies: {
    overflow: 'auto',
    pt: 8,
    pb: 2,
    spacing: 2,
    justifyContent: "space-between",
    alignItems: "center",
  },
}

export default sx