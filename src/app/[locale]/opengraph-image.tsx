import { ImageResponse } from 'next/og';
import { arcadeOgOptions } from '@/lib/seo/og-font';
import { OG_MISS_CACHE_HEADERS } from '@/lib/seo/og-cache';
import { hasLocale } from '@/lib/i18n/dictionaries';
import { getPublishedQuizCount } from '@/lib/data/public';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// La ruta es dinámica (el conteo lee cookies() vía el cliente SSR), así que
// `revalidate` no la cachearía: el cacheo va en cabeceras, como en api/og/result.
const CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
};

function brandCard() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#101019',
        color: '#d9ff43',
        fontSize: 72,
        fontFamily: 'Archivo Black',
      }}
    >
      QUIZVERSE
    </div>
  );
}

export default async function HomeOpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const uiLocale = hasLocale(locale) ? locale : 'en';
  const count = await getPublishedQuizCount(uiLocale);
  if (count === 0) {
    return new ImageResponse(brandCard(), {
      ...(await arcadeOgOptions()),
      headers: OG_MISS_CACHE_HEADERS,
    });
  }

  const es = uiLocale === 'es';
  const copy = es
    ? {
        stampL: 'GRATIS · SIN CUENTA',
        stampR: 'RETO DIARIO',
        kicker: 'JUEGA GRATIS',
        line1: `${count} quizzes.`,
        line2: 'En 4 minutos.',
        p1: `${count} Quizzes`,
        p2: 'Trivia y Test',
        p3: 'ES y EN',
        cta: 'JUGAR AHORA →',
        qHead: 'RETO DIARIO · #01',
        qTxt: '¿Qué país tiene más husos horarios?',
        optA: 'Rusia',
        optB: 'Francia',
        optC: 'EE. UU.',
      }
    : {
        stampL: 'FREE · NO SIGNUP',
        stampR: 'DAILY CHALLENGE',
        kicker: 'PLAY FOR FREE',
        line1: `${count} quizzes.`,
        line2: 'Under 4 min.',
        p1: `${count} Quizzes`,
        p2: 'Trivia & Match',
        p3: 'EN & ES',
        cta: 'PLAY NOW →',
        qHead: 'DAILY QUIZ · #01',
        qTxt: 'Which country spans the most time zones?',
        optA: 'Russia',
        optB: 'France',
        optC: 'United States',
      };

  return new ImageResponse(
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#1c1438',
        fontFamily: 'Archivo Black',
        overflow: 'hidden',
      }}
    >
      {/* Graphic corner bursts */}
      <div
        style={{
          position: 'absolute',
          top: -150,
          left: -110,
          width: 320,
          height: 320,
          borderRadius: 999,
          background: '#d9ff43',
          border: '5px solid #101019',
          display: 'flex',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -180,
          right: -110,
          width: 360,
          height: 360,
          borderRadius: 999,
          background: '#ff5a7a',
          border: '5px solid #101019',
          display: 'flex',
        }}
      />

      {/* Side vertical ticket stamps */}
      <div
        style={{
          position: 'absolute',
          left: -46,
          top: 298,
          transform: 'rotate(-90deg)',
          background: '#f6f3ff',
          color: '#101019',
          border: '2px solid #101019',
          borderRadius: 4,
          padding: '5px 12px',
          fontSize: 12,
          letterSpacing: '0.12em',
          display: 'flex',
        }}
      >
        {copy.stampL}
      </div>
      <div
        style={{
          position: 'absolute',
          right: -32,
          top: 298,
          transform: 'rotate(90deg)',
          background: '#f6f3ff',
          color: '#101019',
          border: '2px solid #101019',
          borderRadius: 4,
          padding: '5px 12px',
          fontSize: 12,
          letterSpacing: '0.12em',
          display: 'flex',
        }}
      >
        {copy.stampR}
      </div>

      {/* Main collectible arcade ticket */}
      <div
        style={{
          position: 'relative',
          width: 996,
          height: 536,
          background: '#101019',
          border: '4px solid #d9ff43',
          borderRadius: 22,
          boxShadow: '12px 12px 0 #7c3aed',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        {/* Ticket side notches */}
        <div
          style={{
            position: 'absolute',
            left: -17,
            top: 249,
            width: 30,
            height: 30,
            borderRadius: 999,
            background: '#1c1438',
            border: '4px solid #d9ff43',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: -17,
            top: 249,
            width: 30,
            height: 30,
            borderRadius: 999,
            background: '#1c1438',
            border: '4px solid #d9ff43',
            display: 'flex',
          }}
        />

        {/* Left column */}
        <div
          style={{
            flex: 1,
            padding: '38px 16px 36px 42px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 11,
                  background: '#d9ff43',
                  color: '#101019',
                  fontSize: 28,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}
              >
                Q
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: 28,
                  color: '#f6f3ff',
                  letterSpacing: '-0.04em',
                }}
              >
                QUIZ<span style={{ color: '#d9ff43' }}>VERSE</span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                marginTop: 18,
                fontSize: 15,
                color: '#d9ff43',
                letterSpacing: '0.16em',
              }}
            >
              {copy.kicker}
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                marginTop: 10,
                fontSize: 60,
                lineHeight: 1.0,
                letterSpacing: '-0.04em',
                color: '#f6f3ff',
              }}
            >
              <div style={{ display: 'flex' }}>{copy.line1}</div>
              <div style={{ display: 'flex', color: '#d9ff43' }}>{copy.line2}</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'row', marginTop: 24 }}>
              <div
                style={{
                  display: 'flex',
                  background: '#d9ff43',
                  color: '#101019',
                  borderRadius: 10,
                  padding: '9px 14px',
                  fontSize: 16,
                  marginRight: 10,
                }}
              >
                {copy.p1}
              </div>
              <div
                style={{
                  display: 'flex',
                  background: '#c4b5fd',
                  color: '#101019',
                  borderRadius: 10,
                  padding: '9px 14px',
                  fontSize: 16,
                  marginRight: 10,
                }}
              >
                {copy.p2}
              </div>
              <div
                style={{
                  display: 'flex',
                  background: '#fda4af',
                  color: '#101019',
                  borderRadius: 10,
                  padding: '9px 14px',
                  fontSize: 16,
                }}
              >
                {copy.p3}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                background: '#d9ff43',
                color: '#101019',
                borderRadius: 12,
                padding: '14px 26px',
                fontSize: 20,
                boxShadow: '4px 4px 0 #7c3aed',
                marginRight: 18,
              }}
            >
              {copy.cta}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', color: '#c4b5fd', fontSize: 17 }}>
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  background: '#d9ff43',
                  marginRight: 8,
                  display: 'flex',
                }}
              />
              quizverse.org
            </div>
          </div>
        </div>

        {/* Right column: fanned trivia deck */}
        <div
          style={{
            position: 'relative',
            width: 392,
            padding: '28px 28px 28px 8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              width: 314,
              height: 382,
              borderRadius: 18,
              background: '#ff5a7a',
              border: '3px solid #101019',
              transform: 'rotate(7deg)',
              display: 'flex',
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: 314,
              height: 382,
              borderRadius: 18,
              background: '#7c3aed',
              border: '3px solid #101019',
              transform: 'rotate(-5deg)',
              display: 'flex',
            }}
          />
          <div
            style={{
              position: 'relative',
              width: 320,
              background: '#faf8ff',
              color: '#101019',
              borderRadius: 18,
              border: '4px solid #101019',
              padding: 22,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 12,
                color: '#7c3aed',
                letterSpacing: '0.1em',
              }}
            >
              <div style={{ display: 'flex' }}>{copy.qHead}</div>
              <div style={{ display: 'flex' }}>3:45</div>
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: 14,
                fontSize: 21,
                lineHeight: 1.25,
                color: '#101019',
              }}
            >
              {copy.qTxt}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: 16 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '2px solid #101019',
                  background: '#ffffff',
                  fontSize: 16,
                  marginBottom: 9,
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    background: '#101019',
                    color: '#f6f3ff',
                    fontSize: 13,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 10,
                  }}
                >
                  A
                </div>
                {copy.optA}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '2px solid #101019',
                  background: '#d9ff43',
                  fontSize: 16,
                  marginBottom: 9,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 6,
                      background: '#101019',
                      color: '#f6f3ff',
                      fontSize: 13,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 10,
                    }}
                  >
                    B
                  </div>
                  {copy.optB}
                </div>
                <div style={{ display: 'flex' }}>✓</div>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '2px solid #101019',
                  background: '#ffffff',
                  fontSize: 16,
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    background: '#101019',
                    color: '#f6f3ff',
                    fontSize: 13,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 10,
                  }}
                >
                  C
                </div>
                {copy.optC}
              </div>
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 36,
              right: 20,
              transform: 'rotate(-6deg)',
              background: '#ff5a7a',
              color: '#ffffff',
              borderRadius: 10,
              border: '3px solid #101019',
              boxShadow: '4px 4px 0 #101019',
              padding: '8px 14px',
              fontSize: 16,
              display: 'flex',
            }}
          >
            +100 PTS
          </div>
        </div>
      </div>
    </div>,
    { ...(await arcadeOgOptions()), headers: CACHE_HEADERS }
  );
}
