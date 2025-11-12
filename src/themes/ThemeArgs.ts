import UiVariables from "./UiVariables";

// for quick theme customization
export const themeArgs = {
  common: {
      logo: '/logo.svg', // since the vite has served the ``/public`` folder, you can simply place your logo in it
      fontFamily: [
          'Satoshi',
          'sans-serif',
      ].join(','), // the font family, if you want use some specific font, you need to first import it from google fonts
      shapeBorderRadius: 8, // use for some shape's border radius, like paper, input...
  },
  light: {
      presetColorMain: '#1A3003', // use for button link ...
      presetColorSeries: {
        primary100: '#EDFEC9',
        primary300: '#BAF74F',
        primary500: '#87D30F',
        primary800: '#3F650F',
        primary900: '#365611',
        primary950: '#1A3003',
        secondary50: '#F6F6F6',
        white: '#FFFFFF',
        black: '#000000',
      },
      presetColorSecondary: '#1A3003', // use for top navbar
      inputBackground: '#F8FAFC', // use for input background, will auto generate some other state's color
      inputBorder: '#2626261A',
      brandTertiary: '#5D5D5D',
      shadowXs: '#0A0D120D',
      asterisk: '#FF0000',
      successPopupBackground: '#0080001A',
      deleteButtonBackground: '#BD0000',

      borderLight: '#0000001A',       // 10% opacity black - used for borders
      borderMedium: '#00000033',      // 20% opacity black
      backgroundLight: '#F5F5F5',     // Used for search inputs, select backgrounds, progress bars background
      backgroundMedium: '#E0E0E0',    // Lighter gray, Used for borders/dividers
      backgroundDark: '#323232',      // Used for table headers
      
      // Gray color scale
      gray: {
        // Transparent grays
        backgroundTransparent: '#0000000D', // 5% opacity black
        blackTransparent40: '#00000066', // 40% opacity black - for text, icons, etc.
        
        // Text and UI grays
        textQuaternary: '#A3A3A3',      // Used for input helper text
        textLight: '#A5A5A5',           // Used for placeholders
        textMedium: '#474747',          // Used for input labels
        textDark: '#262626',            // Used for darker text
        
        // Other UI grays
        progressBar: '#D7D7D7',         // Used for progress bars
        
        // Black shades
        black: '#000000',               // Pure black
        blackHover: '#222222',          // Slightly lighter black for hover states
      },
      red: {
        normal: '#ff0000',
        hover: '#ff000070', 
      },
      // According to the documentation, the generated UI variables
      // https://www.figma.com/design/Uu490hPaVOXIfMNj1upLqw/QuickLaunch-Template?node-id=3-15&p=f&vars=1&m=dev
      variables: UiVariables
  },
  dark: {
      presetColorMain: '#90caf9', // use for button link ...
      presetColorSeries: {
        primary100: '#90caf9',
        primary300: '#90caf9',
        primary500: '#90caf9',
        primary800: '#90caf9',
        primary900: '#90caf9',
        primary950: '#90caf9',
        
      },
      presetColorSecondary: '#FBBA72', // use for top navbar
      inputBackground: '#F8FAFC', // use for input background, will auto generate some other state's color
  }
}