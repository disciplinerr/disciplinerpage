import styled from 'styled-components';

export const Section = styled.section`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding: 110px 0;
`;

export const Inner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 44px;
`;

export const Head = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Eyebrow = styled.div`
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 13px;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.colors.textFaint};
`;

export const Title = styled.h2`
  margin: 0;
  font-size: clamp(32px, 3.6vw, 46px);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.08;
  max-width: 680px;
  text-wrap: balance;
`;

export const Window = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.borderMid};
  border-radius: ${({ theme }) => theme.radius.xl};
  background: ${({ theme }) => theme.colors.surfaceAlt};
  overflow: hidden;
  box-shadow: 0 32px 100px rgba(0, 0, 0, 0.55);
`;

export const TitleBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 18px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Dot = styled.span`
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.borderStrong};
`;

export const Url = styled.span`
  margin-left: 10px;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 11.5px;
  color: ${({ theme }) => theme.colors.textFaint};
`;

export const Canvas = styled.div`
  aspect-ratio: 16 / 9;
  display: flex;
  align-items: center;
  justify-content: center;
  background: repeating-linear-gradient(
    45deg,
    ${({ theme }) => theme.colors.surface} 0 14px,
    #0c0c0c 14px 28px
  );
`;

export const Placeholder = styled.span`
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textFaint};
  border: 1px dashed ${({ theme }) => theme.colors.borderStrong};
  border-radius: 8px;
  padding: 10px 18px;
  background: rgba(10, 10, 10, 0.7);
`;
