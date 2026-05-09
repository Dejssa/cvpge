import { common } from '@mui/material/colors'

const sx = {
  divider: {
    height: 36,
    mx: 2,
    my: 1,
    background: common.white,
  },
  bar: (isMobile = false) => {
    if (isMobile) {
      return {
        background: common.black,
        height: 90,
      }
    }

    return {
      background: common.black,
    }
  },
  barContent: {
    justifyContent: "space-between",
    alignItems: "center",
  },
  person: (isMobile = false) => {
    if (isMobile) {
      return {
        py: 1,
      }
    }

    return {
      alignItems: 'center',
    }
  },
  container: {
    display: 'flex',
    width: 1170,
    m: '0 auto',
  },
}

export default sx