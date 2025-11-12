import { defaultTheme } from 'react-admin';
import { deriveColor } from '@/utils';
import { themeArgs } from './ThemeArgs';

/**
 * 
 * We can customize our theme here
 * please see the 'defaultTheme' for more details, and override some specific style
 * 
 * doc url: https://marmelab.com/react-admin/AppTheme.html#writing-a-custom-theme
 */

// -------------deep customize---------------
// for the dark mode
export const customDarkTheme = {
    palette: {
        primary: {
            main: themeArgs.dark.presetColorMain,
            colorSeries: themeArgs.dark.presetColorSeries,
        },
        secondary: {
            main: themeArgs.dark.presetColorSecondary,
        },
        
        mode: 'dark' as 'dark', // Switching the dark mode on is a single property value change.
    },
    sidebar: {
        width: '200px',
    },
    typography: {
        // responsiveFontSizes: true,
        fontFamily: themeArgs.common.fontFamily,
        fontSize: '14px',
    },
    shape: {
        borderRadius: themeArgs.common.shapeBorderRadius,
    },
    components: {
        ...defaultTheme.components,
        RaMenuItemLink: {
            styleOverrides: {
                root: {
                    borderLeft: '3px solid #000',
                    '&.RaMenuItemLink-active': {
                        borderLeft: '3px solid ' + themeArgs.dark.presetColorMain,
                        backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    },
                },
            },
        },
        MuiFilledInput: {
            styleOverrides: undefined,
        },
        MuiAppBar: {
            styleOverrides: {
                colorSecondary: {
                    color: '#ffffffb3',
                    backgroundColor: '#616161',
                },
            },
            defaultProps: {
                elevation: 1,
            },
        },
    },
};

// for the light mode
export const customLightTheme = {
    palette: {
        primary: {
            main: themeArgs.light.presetColorMain,
            colorSeries: themeArgs.light.presetColorSeries
        },
        secondary: {
            light: '#5f5fc4',
            main: themeArgs.light.presetColorSecondary,
            dark: '#001064',
            contrastText: '#fff',
        },
        background: {
            default: '#fff',
        },
        mode: 'light' as 'light',
    },
    typography: {
        // responsiveFontSizes: true,
        fontFamily: themeArgs.common.fontFamily,
        fontSize: '14px',
    },
    shape: {
        borderRadius: themeArgs.common.shapeBorderRadius,
    },
    sidebar: {
        width: '200px',
    },
    components: {
        ...defaultTheme.components,
        RaMenuItemLink: {
            styleOverrides: {
                root: {
                    '&.RaMenuItemLink-active > p': {
                        borderBottom: '0px',
                        textDecoration: 'underline',
                    },
                    // '&.RaMenuItemLink-active': {
                    //     position: 'relative',

                    //     '&::before': {
                    //         content: '""',
                    //         width: '3px',
                    //         position: 'absolute',
                    //         left: 0,
                    //         top: 0,
                    //         height: '100%',
                    //         backgroundColor: themeArgs.light.presetColorMain
                    //     },
                    //     backgroundColor: '#f5f5f5',
                    // },
                },
            },
        },
        RaMenuItem: {
            styleOverrides: {
                root: {
                    '&:hover': {
                        backgroundColor: '#d00000',
                    },
                },
            },
        },
        RaSearchInput: {
            styleOverrides: {
                root: {
                    '& .MuiFilledInput-root': {
                        width: '433px',
                        height: '44px',
                        borderRadius: themeArgs.common.shapeBorderRadius,
                        border: `1px solid ${themeArgs.light.borderLight}`,
                        padding: '8px 16px',
                        gap: '8px',
                        position: 'relative',
                        '&:before': {
                            display: 'none'
                        },
                        '&:after': {
                            display: 'none'
                        },
                        '&, &:hover, &:focus, &.Mui-focused': {
                            borderRadius: themeArgs.common.shapeBorderRadius,
                            backgroundColor: themeArgs.light.backgroundLight,
                        },
                        '& .MuiInputAdornment-root': {
                            position: 'absolute',
                            left: '16px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            margin: 0,
                            pointerEvents: 'none',
                            height: '24px',
                            width: '24px',
                            '& .MuiSvgIcon-root': {
                                display: 'none'  // Hide the default icon
                            },
                            '&::after': {  // Custom icon
                                content: '""',
                                position: 'absolute',
                                width: '100%',
                                height: '100%',
                                backgroundImage: 'url("/icons/MagnifyingGlass.svg")',
                                backgroundSize: 'contain',
                                backgroundRepeat: 'no-repeat'
                            }
                        },
                        '& .MuiInputBase-input': {
                            padding: '0 0 0 32px',
                            '&::placeholder': {
                                fontWeight: 500,
                                fontSize: '16px',
                                lineHeight: '19.36px',
                                letterSpacing: '0%',
                                color: themeArgs.light.gray.black,
                            }
                        }
                    }
                }
            }
        },
        RaCreateButton: {
            styleOverrides: {
                root: {
                    height: '44px',
                    borderRadius: themeArgs.common.shapeBorderRadius,
                    padding: '8px 20px',
                    // background: themeArgs.light.gray.black,
                    background: themeArgs.light.gray.black,
                    color: '#FFFFFF',
                    textTransform: 'none',
                    fontWeight: 500,
                    fontSize: '16px',
                    lineHeight: '19.36px',
                    letterSpacing: '0.5px',
                    '&:hover': {
                        // backgroundColor: themeArgs.light.gray.blackHover,  // lightly darker on hover
                        backgroundColor: themeArgs.light.gray.blackHover
                    },
                    '& .MuiButton-startIcon': {
                        marginRight: '8px',
                        '& .MuiSvgIcon-root': {
                            display: 'none'  // Hide the default icon
                        },
                        '&::before': {  // Custom icon
                            content: '""',
                            display: 'inline-block',
                            width: '24px',
                            height: '24px',
                            backgroundImage: 'url("/icons/Plus.svg")',
                            backgroundSize: 'contain',
                            backgroundRepeat: 'no-repeat',
                            filter: 'brightness(0) invert(1)',
                        }
                    }
                }
            }
        },
        RaListToolbar: {
            styleOverrides: {
                root: {
                    paddingBottom: '8px',
                }
            }
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    fontSize: '14px',
                    '&:not(.table-field)': {
                        textAlign: 'center',
                        '&:first-of-type': {
                            textAlign: 'left',
                        },
                        ':last-child': {
                            textAlign: 'right',
                        },
                        height: '52px',
                    },
                    '&.table-field': {
                        lineHeight: '22px',
                    },
                    '&.table-field-name': {
                        width: '200px',
                        background: themeArgs.light.gray.backgroundTransparent,
                        borderRight: `1px solid ${themeArgs.light.borderLight}`,
                        padding: '8px 16px',
                        fontWeight: '700',
                    },
                    '&.table-field-value': {
                        padding: '8px 16px',
                        '& .table-field-value-wrapper': {
                            display: 'flex',
                            alignItems: 'center',
                            '& .MuiBox-root': {
                                flexGrow: 1,
                            },
                            '& .locked-field': {
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                color: themeArgs.light.gray.blackTransparent40,
                            },
                        },
                        '& form': {
                            display: 'flex',
                            '& .edit-form': {
                                flexGrow: 1,
                                padding: '0px',
                                display: 'flex',
                                alignItems: 'center',
                                '& .MuiStack-root': {
                                    width: '100%',
                                },
                                '& .MuiFormControl-root': {
                                    width: '100%',
                                    padding: '0px',
                                    border: '0px',
                                    boxShadow: 'unset',
                                    '& .MuiFormLabel-root': {
                                        display: 'none',
                                    },
                                },
                            },
                        },
                    },
                    '& .image-container': {
                        '& .image': {
                            borderRadius: themeArgs.common.shapeBorderRadius,
                            height: '100%',
                            overflow: 'hidden',
                            maxHeight: '214px',
                        },
                    },
                    '& a': {
                        fontWeight: 500,
                        fontSize: '14px',
                        lineHeight: '100%',
                        color: themeArgs.light.gray.black,
                    }
                }
            }
        },
        MuiTable: {
            styleOverrides: {
                root: {
                    borderRadius: themeArgs.common.shapeBorderRadius,
                    borderCollapse: 'separate',
                    border: `1px solid ${themeArgs.light.borderLight}`,
                    '& .MuiTableHead-root': {
                        background: themeArgs.light.backgroundDark,
                        '& .MuiTableRow-root': {
                            '& .RaDatagrid-headerCell': {
                                background: themeArgs.light.backgroundDark,
                                color: '#fff',

                                '&:hover > span': {
                                    color: '#fff',
                                    fontWeight: 600,
                                },

                                '& > span.Mui-active': {
                                    color: '#fff',
                                    fontWeight: 600,
                                    '& > svg': {
                                        color: '#fff',
                                    }
                                },
                                
                            }
                        }
                    }
                }
            }
        },
        MuiSelect: {
            styleOverrides: {
                root: {
                    borderRadius: themeArgs.common.shapeBorderRadius,
                    backgroundColor: themeArgs.light.backgroundLight,
                    height: '40px',
                    fontWeight: 500,
                    fontSize: '16px',
                    lineHeight: '19.36px',
                    letterSpacing: '0%',
                    color: themeArgs.light.gray.black,
                    opacity: '60%',
                    padding: '8px 0 8px 16px',
                    '& .MuiSelect-select.MuiSelect-outlined.MuiInputBase-input': {
                        padding: '0 48px 0 0',
                        minHeight: 'unset',
                    }
                },
                icon: {
                    // Hide the default icon
                    display: 'none',
                },
                outlined: {
                    position: 'relative',
                    '&::after': {
                        content: '""',
                        position: 'absolute',
                        right: '11px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '16px',
                        height: '16px',
                        backgroundImage: 'url("/icons/CaretDown.svg")',
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center',
                        pointerEvents: 'none', // Make sure it doesn't interfere with clicks
                    }
                }
            }
        },
        MuiPaper: {
            styleOverrides: {
                elevation1: {
                    boxShadow: 'none',
                },
                root: {
                    // border: '1px solid #e0e0e3',
                    backgroundClip: 'padding-box',
                    '&:has(> .MuiTable-root:first-of-type)': {
                        marginBottom: '40px',
                    },
                    '&.box-component':{
                        borderRadius: themeArgs.common.shapeBorderRadius,
                        backgroundColor: themeArgs.light.backgroundLight, 
                        marginTop: '24px',
                    },
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                colorSecondary: {
                    color: '#fff',
                    // background: 'linear-gradient(90deg, #4f3cc9, #90caf9)',
                },
            },
            defaultProps: {
                elevation: 1,
            },
        },
        MuiLinearProgress: {
            styleOverrides: {
                colorPrimary: {
                    backgroundColor: '#f5f5f5',
                },
                barColorPrimary: {
                    backgroundColor: '#d7d7d7',
                },
            },
        },
        MuiTableRow: {
            styleOverrides: {
                root: {
                    '&:last-child td': { border: 0 },
                },
            },
        },

        MuiFormHelperText: {
            styleOverrides: {
                root: {
                    marginTop: '8px',
                    fontSize: '13px',
                    lineHeight: '22px',
                    color: themeArgs.light.gray.textQuaternary,
                    marginLeft: '0px',    
                    position: 'absolute',
                    bottom: '-25px',
                    left: '0px',
                    '&:empty, &:has(span)': {
                        display: 'none',
                    },
                    '&#password-helper-text': {
                        bottom: 'unset',
                        top: '62px',
                    },
                },
            },
        },
        MuiCheckbox: {
            styleOverrides: {
                root: {
                    // color: '#262626',

                    // '& > .MuiSvgIcon-root': {
                    //     width: '20px',
                    //     height: '20px',
                    //     borderRadius: '6px',
                    // },
                    '&.Mui-checked': {
                        color: themeArgs.light.presetColorSeries.primary500,
                    },
                },
            },
        },
        MuiInputLabel: {
            styleOverrides: {
              root: {
                color: '#474747',
                '&.MuiInputLabel-outlined': {
                    position: 'relative',
                    transform: 'none',
                    marginBottom: '8px',
                    fontSize: '14px',
                    textTransform: 'capitalize',

                    '& span[aria-hidden="true"]': {
                        color: 'transparent',
                         '&:before': {
                             'content': '"*"',
                             color: themeArgs.light.asterisk,
                         }
                     }
                },
              },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    // marginTop: '8px',
                    borderRadius: '4px',
                    padding: '0px',
                    '&.MuiOutlinedInput-root > input.MuiInputBase-input.MuiOutlinedInput-input::placeholder, &.MuiOutlinedInput-root > textarea.MuiInputBase-input.MuiOutlinedInput-input::placeholder': {
                        color: '#26262633',
                        fontSize: '13px',
                        fontWeight: '400',
                        lineHeight: '22px',
                        opacity: '100% !important',
                    },
                    '&.MuiAutocomplete-inputRoot.MuiOutlinedInput-root': {
                        padding: '0px',
                    },
                    '& fieldset': {
                        top: 0,
                        '& legend': {
                            display: 'none',
                        }
                    },
                    '& .MuiOutlinedInput-input, & .MuiAutocomplete-input.MuiOutlinedInput-input': {
                        padding: '0px',
                        '&::placeholder': {
                            color: '#26262633',
                            fontSize: '13px',
                            fontWeight: '400',
                            lineHeight: '22px',
                            opacity: '100% !important',
                        },
                    },
                    '& .MuiInputBase-inputMultiline': {
                        minHeight: '77px',
                    },
                    '&:has(.MuiInputBase-input:not(:placeholder-shown)).file-input': {
                        '& .MuiInputBase-input': {
                            height: '0px',
                        }
                    }
                },
                notchedOutline: {
                    border: '0px',
                },
            },
        },
        MuiFilledInput: {
            styleOverrides: {
                root: {
                    backgroundColor: themeArgs.light.inputBackground,
                    '&:before': {
                        borderBottomColor: '#CBD5E1',
                    },
                    '&$disabled': {
                        backgroundColor: deriveColor(themeArgs.light.inputBackground, 1.5),
                    },
                    '&:hover': {
                        backgroundColor: deriveColor(themeArgs.light.inputBackground, 2),
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: '16px',
                    padding: '2px 8px',
                    fontSize: '12px',
                    height: '22px',
                    '&.show-options': {
                        '& .MuiChip-label': {
                            padding: '0px',
                        },
                    },
                },
            },
        },
        RaToolbar: {
            styleOverrides: {
                root: {
                    backgroundColor: '#fff',
                    justifyContent: 'flex-end'
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    fontSize: '16px',
                    lineHeight: '19.36px',
                    fontWeight: '400',
                    textTransform: 'capitalize',
                    padding: '8px',
                    borderRadius: themeArgs.common.shapeBorderRadius,
                    height: '40px',
                    '&[aria-label="Save"]': {
                        '& .MuiSvgIcon-root': {
                            display: 'none',
                        }
                    },
                    '&.Mui-disabled[disabled]': {
                        color: 'rgba(0, 0, 0, 0.26)',
                        boxShadow: 'none',
                        backgroundColor: 'rgba(0, 0, 0, 0.12)',
                    },
                    '&.page-number': {
                        minWidth: 'unset',
                        fontWeight: '400',
                        fontSize: '16px',
                        lineHeight: '19.36px',
                        width: '40px',
                        height: '40px',
                    },
                    '&.arrow-icon': {
                        // backgroundColor: themeArgs.light.backgroundDark,
                        backgroundColor: '#D9D9D9',
                        '& span': {
                            margin: '0px',
                            '& svg': {
                                width: '24px',
                                height: '24px',
                            }
                        }
                    },
                    '&.primary': {
                        backgroundColor: themeArgs.light.red.normal,
                        color: '#FFFFFF',
                        boxShadow: `0px 1px 2px 0px ${themeArgs.light.shadowXs}`,
                        padding: '8px 14px',

                        '&:hover': {
                            backgroundColor: themeArgs.light.red.hover,
                        },
                    },
                    '&.secondary': {
                        // border: `1px solid ${themeArgs.light.presetColorSeries.secondary50}`,
                        // backgroundColor: themeArgs.light.presetColorSeries.secondary50,
                        border: `1px solid ${themeArgs.light.presetColorSeries.black}`,
                        backgroundColor: themeArgs.light.presetColorSeries.white,
                        color: themeArgs.light.presetColorSeries.black,
                        padding: '8px 14px',
                        '&[disabled]': {
                            borderColor: themeArgs.light.presetColorSeries.white,
                        },
                        '&:hover': {
                            backgroundColor: themeArgs.light.presetColorSeries.secondary50
                        }
                    },
                    '&.editable-table': {
                        height: 'unset',
                        padding: '0px',
                        fontSize: '14px',
                        fontWeight: '500',
                        lineHeight: '22px',
                        textDecoration: 'underline',
                        textDecorationStyle: 'solid',
                    },
                    '&.publish': {
                        padding: '8px 16px',
                        '&::before': {  // Custom icon
                            content: '""',
                            display: 'inline-block',
                            width: '24px',
                            height: '24px',
                            marginRight: '8px',
                            backgroundImage: 'url("/icons/ExternalLink.svg")',
                            backgroundSize: 'contain',
                            backgroundRepeat: 'no-repeat',
                            filter: 'brightness(0) invert(1)',
                        }
                    },
                    '&.delete-button': {
                        backgroundColor: themeArgs.light.deleteButtonBackground,
                        minWidth: '40px',
                        '& .MuiButton-icon': {
                            margin: '0',
                        }
                    },  
                },
                contained: {
                    backgroundColor: themeArgs.light.presetColorSeries.primary950,
                    color: themeArgs.light.presetColorSeries.primary300,
                },
            },
        },
        MuiBox: {
            styleOverrides: {
                root: {
                    '&.page-control-wrapper': {
                        display: 'flex',
                    },
                },
            },
        },
        MuiToolbar: {
            styleOverrides: {
                root: {
                    '&.pagination-tool-bar': {
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '16px 0px 0px 0px'
                    },
                    '&.dialog-tool-bar': {
                        display: 'flex',
                        gap: '12px',
                        padding: '16px 0px 0px',
                        borderTop: `1px solid ${themeArgs.light.borderLight}`,
                        marginTop: '24px',
                        minHeight: 'unset',
                    },
                    '& .MuiSelect-select, & .MuiTypography-root': {
                        fontSize: '14px',
                        '&.page-number': {
                            fontSize: '16px',
                        },
                    },
                },
            },
        },
        MuiTypography: {
            styleOverrides: {
                root: {
                    '&.body-small-regular': {
                        fontSize: '14px',
                        lineHeight: '22px',
                    },
                    '&.opacity-60': {
                        opacity: '60%',
                    },
                    '&.italic': {
                        fontStyle: 'italic'
                    },
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: {
                    padding: '24px',
                },
            },
        },
        MuiDialogTitle: {
            styleOverrides: {
                root: {
                    padding: '0px',
                    fontWeight: '400',
                    fontSize: '23px',
                    lineHeight: '30px',
                    letterSpacing: '0.25px',
                },
            },
        },
        MuiDialogContent: {
            styleOverrides: {
                root: {
                    padding: '0px',
                    '& .RaCreate-main.RaCreate-noActions': {
                        marginTop: '8px',
                    },
                    '& .MuiCardContent-root': {
                        padding: '0px',
                    },
                },
            },
        },
        MuiTextField: {
            defaultProps: {
                variant: 'outlined',
            },
        },
        MuiFormControl: {
            defaultProps: {
                variant: 'outlined',
            },
            styleOverrides: {
                root: {
                    border: `1px solid ${themeArgs.light.inputBorder}`,
                    borderRadius: themeArgs.common.shapeBorderRadius,
                    boxShadow: '0px 1px 2px 0px #1018280D',
                    padding: '8px 12px',
                    '&.ra-input-keyword': {
                        border: 'unset',
                        boxShadow: 'unset',
                        padding: 'unset',
                    },
                    '&.MuiFormControl-fullWidth': {
                        width: 'calc(100% - 26px)',
                    },
                    '&.ra-input-password:has(.MuiFormHelperText-root:not(:empty))': {
                        marginBottom: '46px',
                    },
                    // Add margin-bottom when helper text is not empty
                    '&:has(.MuiFormHelperText-root:not(:empty))': {
                        marginBottom: '36px',
                    },
                    // Default empty helper text include a span not empty
                    '&:has(.MuiFormHelperText-root > span:not(:empty))': {
                        marginBottom: 'unset',
                    },
                }
            },
        },
        MuiBreadcrumbs: {
            styleOverrides: {
                root: {
                    fontSize: '14px',
                }
            }
        },
        MuiAlert: {
            styleOverrides: {
                root: {
                    alignItems: 'center',
                    '&.MuiAlert-colorInfo': {
                        backgroundColor: themeArgs.light.gray.backgroundTransparent,
                        color: themeArgs.light.gray.black,
                        fontWeight: '400',
                        fontSize: '14px',
                        lineHeight: '22px',
                        marginTop: '24px',
                        '& .MuiSvgIcon-root': {
                            // Hide the default icon
                            color: 'transparent',
                            backgroundImage: 'url("/icons/Info.svg")',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'center',
                            backgroundSize: '24px 24px',
                            width: '24px',
                            height: '24px',
                        },
                        '& .MuiAlert-icon': {
                            marginRight: '8px',
                        },
                    },
                    '& .MuiAlert-message': {
                        width: '100%',
                        '& .MuiBox-root': {
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center',
                            width: '100%',
                            '& .MuiLink-root': {
                                color: 'inherit',
                                textDecoration: 'underline',
                                opacity: '60%',
                                '&:hover': {
                                  opacity: '80%',
                                }
                            },
                        },
                    },
                }
            }
        },
        MuiGrid: {
            styleOverrides: {
                root: {
                    '&.MuiGrid-item:not(.pure-grid)': {
                        paddingTop: '24px',
                        '&:has(> .body-small-regular:first-of-type)': {
                            paddingTop: '16px',
                        },
                        '&.not-first-field': {
                            paddingLeft: '24px',
                        },
                        '&.section-items': {
                            backgroundColor: themeArgs.light.presetColorSeries.white,
                            borderRadius: themeArgs.common.shapeBorderRadius,
                            marginTop: '16px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '28px 23px',
                            '& .MuiStack-root': {
                                width: '100%',
                            },
                        },
                    },
                    '& .MuiAlert-colorInfo': {
                        margin: '0px',
                    },
                },
            }
        },
        MuiSvgIcon: {
            styleOverrides: {
                root: {
                    '&[data-testid="ArrowDropDownIcon"]': {
                        color: 'transparent', // Hide the default icon color
                        backgroundImage: 'url("/icons/CaretDown.svg")',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center',
                        backgroundSize: '16px 16px',
                        width: '16px',
                        height: '16px',
                    },
                },
            }
        },
        MuiSnackbarContent: {
            styleOverrides: {
                root: {
                    padding: '12px 16px',
                    fontWeight: '400',
                    fontSize: '14px',
                    lineHeight: '22px',
                    height: '48px',
                    color: themeArgs.light.gray.black,
                    position: 'absolute',
                    bottom: '57px',
                    '&.MuiPaper-elevation': {
                        minWidth: 'max-content',
                    },
                    '&::before': {  // Custom icon
                        content: '""',
                        display: 'inline-block',
                        width: '24px',
                        height: '24px',
                        marginRight: '8px',
                        backgroundImage: 'url("/icons/CircleCheck.svg")',
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        color: themeArgs.light.gray.black,
                    },
                    '& .MuiSnackbarContent-message': {
                        padding: '0px',
                    },
                    '&.RaNotification-success': {
                        backgroundColor: themeArgs.light.successPopupBackground,
                        color: themeArgs.light.gray.black,
                    }
                },
            }
        },
        MuiMenuItem: {
            styleOverrides: {
                root: {
                    '& .MuiListItemIcon-root, & .MuiListItemIcon-root.RaMenuItemLink-icon': {
                        minWidth: 'unset',
                        paddingRight: '11px',
                    }
                },
            }
        },
        MuiCardContent: {
            styleOverrides: {
                root: {
                    '&.gray': {
                        backgroundColor: themeArgs.light.gray.backgroundTransparent
                    }
                    
                }
            }
        },
    },
};
