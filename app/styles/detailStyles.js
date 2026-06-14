export const DETAIL_CSS = `
.detail{
  padding: 24px;
  border: 1px solid rgba(234, 179, 8, 0.12);
  border-radius: 8px;
  background: transparent;
  box-shadow: 0 4px 18px rgba(0,0,0,0.12);
  color: #f7f8f8;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial;
}
.detail__header {
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255,255,255,0.03);
}
.detail__title{
  color: #facc15;
  font-size: 28px;
  margin: 0;
}
.detail__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: start;
}
.grid-1fr{
  grid-template-columns:  1fr;
}

.detail__section {
  display: block;
}

.detail__section-title {
  color: #facc15;
  font-weight: 600;
  margin: 8px 0 8px 0;
  font-size: 18px;
}

.detail__list {
  list-style: none;
  margin: 0 0 16px 0;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid rgba(255,255,255,0.03);
  background: rgba(255,255,255,0.02);
}

.detail__list li {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255,255,255,0.02);
}

.label { color: #9aa0a6; font-weight: 500; }
.value { color: #c7ced6; text-align: right; }

.detail__relations {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  overflow-x: hidden;
  max-height: 300px;
}
.detail__relations li {
  padding: 8px 12px;
  border-radius: 6px;
  background: rgba(255,255,255,0.01);
  border: 1px solid rgba(255,255,255,0.02);
  transition: transform .12s ease, background .12s ease;
}
.detail__relations li:hover {
  transform: translateX(6px);
  background: rgba(234,179,8,0.04);
}

/* enlaces */
.detail__relations a,.value a {
  color: #facc15;
  text-decoration: none;
  font-weight: 500;
}
.detail__relations a:hover,.value a:hover {
  text-decoration: underline;
}
`;
