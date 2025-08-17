// uno.config.ts
import {
    defineConfig, presetAttributify, presetIcons,
    presetTypography, presetUno, presetWebFonts,
    transformerDirectives, transformerVariantGroup
  } from 'unocss'
  
  export default defineConfig({
    rules: [
      //
    ],
    shortcuts: {
      'navContainer': 'w-[95%] mx-auto text-4.4 flex items-center h-16 lg:w-[85%]',
      'subContainer': 'w-full mx-auto text-3.6 lg:w-[65%]',
      'editor': 'w-full mx-auto text-4 lg:w-[80%]'
    },
    theme: {
      colors: {
        // ...
      }
    },
    presets: [
      presetUno(),
      presetAttributify(),
      presetIcons(),
      presetTypography(),
      presetWebFonts({
        fonts: {
          // ...
        },
      }),
    ],
    transformers: [
      transformerDirectives(),
      transformerVariantGroup(),
    ],
  })