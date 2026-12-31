import { Children, ReactNode, useRef, useState } from 'react';

import { Box, IconButton, Stack } from '@mui/material';
import {
  ArrowBack,
  ArrowForward,
  Circle,
  CircleOutlined,
} from '@mui/icons-material';

type CarouselProps = {
  label: string;
  children: ReactNode;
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
            sx={{
              flex: '0 0 100%',
              minWidth: 0,
              scrollSnapAlign: 'start',
            }}
          >
            {slide}
          </Box>
        ))}
      </Box>
      {slides.length > 1 && (
        <Stack
          direction="row"
          sx={{
            alignItems: 'center',
            justifyContent: 'flex-end',
            mt: 1,
          }}
        >
          {slides.map((_, index) => (
            <IconButton
              key={index}
              size="small"
              color="primary"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === current}
              onClick={() => goTo(index)}
            >
              {index === current ? (
                <Circle fontSize="inherit" />
              ) : (
                <CircleOutlined fontSize="inherit" />
              )}
            </IconButton>
          ))}
          <IconButton
            aria-label="Previous slide"
            color="primary"
            onClick={() => goTo(current - 1)}
          >
            <ArrowBack />
          </IconButton>
          <IconButton
            aria-label="Next slide"
            color="primary"
            onClick={() => goTo(current + 1)}
          >
            <ArrowForward />
          </IconButton>
        </Stack>
      )}
    </Box>
  );
};
