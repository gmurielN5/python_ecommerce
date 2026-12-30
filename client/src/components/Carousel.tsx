import { Children, ReactNode, useRef, useState } from 'react';

import { Box, IconButton } from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';

type CarouselProps = {
  label: string;
  children: ReactNode;
};

const arrowStyles = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  color: 'common.white',
  bgcolor: 'rgba(0, 0, 0, 0.7)',
  '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.85)' },
};

export const Carousel: React.FC<CarouselProps> = ({
  label,
  children,
}) => {
  const slides = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  // The scroll position decides the current slide, so swiping, the
  // keyboard and the buttons all stay in sync
  const handleScroll = () => {
    const track = trackRef.current;
    if (track?.clientWidth) {
      setCurrent(Math.round(track.scrollLeft / track.clientWidth));
    }
  };

  const goTo = (index: number) => {
    const track = trackRef.current;
    const target = (index + slides.length) % slides.length;
    track?.scrollTo({ left: target * track.clientWidth });
  };

  return (
    <Box component="section" aria-label={label}>
      <Box sx={{ position: 'relative' }}>
        <Box
          ref={trackRef}
          onScroll={handleScroll}
          sx={{
            display: 'flex',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
            '@media (prefers-reduced-motion: no-preference)': {
              scrollBehavior: 'smooth',
            },
          }}
        >
          {slides.map((slide, index) => (
            <Box
              key={index}
              sx={{ flex: '0 0 100%', minWidth: 0, scrollSnapAlign: 'start' }}
            >
              {slide}
            </Box>
          ))}
        </Box>
        {slides.length > 1 && (
          <>
            <IconButton
              aria-label="Previous slide"
              onClick={() => goTo(current - 1)}
              sx={{ ...arrowStyles, left: 10 }}
            >
              <ChevronLeft />
            </IconButton>
            <IconButton
              aria-label="Next slide"
              onClick={() => goTo(current + 1)}
              sx={{ ...arrowStyles, right: 10 }}
            >
              <ChevronRight />
            </IconButton>
          </>
        )}
      </Box>
      {slides.length > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
          {slides.map((_, index) => (
            <IconButton
              key={index}
              size="small"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === current}
              onClick={() => goTo(index)}
            >
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  bgcolor: index === current ? 'grey.800' : 'grey.400',
                }}
              />
            </IconButton>
          ))}
        </Box>
      )}
    </Box>
  );
};
