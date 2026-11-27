import { ImageResponse } from 'next/og';
import type { PlaceholderPreset } from '@/types';

export const OG_SIZE = {
  width: 1200,
  height: 630,
} as const;

const PRESET_GRADIENTS: Record<PlaceholderPreset, string> = {
  earth: 'linear-gradient(135deg, #7A4B2A 0%, #C8963E 100%)',
  highland: 'linear-gradient(135deg, #1F4D3A 0%, #6B8F71 100%)',
  ember: 'linear-gradient(135deg, #A8452B 0%, #E0B04F 100%)',
};

function getResponsiveTitleSize(title: string): number {
  if (title.length <= 24) return 70;
  if (title.length <= 42) return 58;
  if (title.length <= 60) return 48;
  return 42;
}

export function renderBrandSocialImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: '38px',
          backgroundImage: 'linear-gradient(135deg, #1C1B19 0%, #1F4D3A 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '56px 64px',
            border: '1px solid rgba(200, 150, 62, 0.65)',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '18px',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#E3BE72',
              fontWeight: 600,
            }}
          >
            ETHIOPIA
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <div
              style={{
                display: 'flex',
                fontSize: '86px',
                fontWeight: 700,
                color: '#F6F0E4',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                fontFamily: 'Georgia, serif',
              }}
            >
              Geez Tour
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: '34px',
                color: '#E3BE72',
                lineHeight: 1.3,
              }}
            >
              Travel in the spirit of origins.
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '22px',
              color: '#CFC6B2',
              letterSpacing: '0.02em',
            }}
          >
            Private journeys through Ethiopia
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}

export function renderPresetSocialImage(options: {
  preset: PlaceholderPreset;
  eyebrow: string;
  title: string;
}): ImageResponse {
  const { preset, eyebrow, title } = options;
  const titleSize = getResponsiveTitleSize(title);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          backgroundImage: PRESET_GRADIENTS[preset],
          padding: '38px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            display: 'flex',
            backgroundColor: 'rgba(20, 19, 17, 0.56)',
          }}
        />

        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '54px 62px',
            border: '1px solid rgba(200, 150, 62, 0.65)',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '20px',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#E3BE72',
            }}
          >
            {eyebrow}
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              maxWidth: '960px',
            }}
          >
            <div
              style={{
                display: 'flex',
                fontSize: `${titleSize}px`,
                fontWeight: 700,
                lineHeight: 1.15,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                fontFamily: 'Georgia, serif',
                wordWrap: 'break-word',
              }}
            >
              {title}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                fontSize: '24px',
                fontWeight: 700,
                color: '#F6F0E4',
                letterSpacing: '0.02em',
              }}
            >
              Geez Tour
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: '18px',
                color: '#CFC6B2',
              }}
            >
              Private journeys through Ethiopia
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}
