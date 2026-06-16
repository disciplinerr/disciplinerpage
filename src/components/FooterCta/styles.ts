import styled from 'styled-components';

export const Foot = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding: 130px 0 60px;
`;

export const Inner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 64px;
`;

export const Cta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 28px;
`;

export const Headline = styled.h2`
  margin: 0;
  font-size: clamp(38px, 5vw, 64px);
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1.02;
  max-width: 760px;
  text-wrap: balance;
`;

export const MetaRow = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding-top: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textFaint};
  letter-spacing: 0.04em;
`;
