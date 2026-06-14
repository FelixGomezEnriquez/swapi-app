export const LIST_CSS = `
.entity-list {
    padding: 16px;
}
.search-bar {
    margin: 16px 0;
    display: flex;
    justify-content: center;
    gap: 8px;
}

.search-bar input {
    padding: 0.5rem;
    border: 1px solid #facc15;
    border-radius: 4px;
    background-color: #0000;
    color: #f7f8f8;
    width: 100%;
    max-width: 600px;
    box-shadow: 0 0 5px rgba(250, 204, 21, 0.5);
}

.search-bar input:focus {
    outline: none;
    border-color: #f7f8f8;
    box-shadow: 0 0 5px rgba(0, 123, 255, 0.5);
}

.search-bar button {
    position: relative;
    z-index: 1;
    right: 16px;
    font-size: 20px;
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 4px;
    background-color: #facc15;
    color: #3d3d3d;
    cursor: pointer;
}

.search-bar button:hover {
    background-color: #e0a800;
}

.cards-container {
    display: grid;
    grid-template-columns: repeat(3, minmax(200px, 1fr));
    gap: 24px;
    padding: 24px;
}

.list-card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: linear-gradient(to right bottom, #000 0%, #030712 100%);
    border: 1px solid rgba(234, 179, 8, 0.3);
    color: #f7f8f8;
    padding: 16px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin-bottom: 16px;
}

.list-card:hover {
    box-shadow: 0 4px 8px rgba(234, 179, 8, 0.3);
    transform: translateY(-2px);
    transition: all 0.3s ease;
}

.list-card__title {
    font-size: 20px;
    margin: 0 0 12px 0;
    color: #facc15;
}

.list-card__details {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
}

.list-card__details span {
    margin: 0;
}

.list-card__label {
    color: #656d7c;
}

.list-card__value {
    color: #8a919c;
    text-align: right;
}

.list-card__actions {
    margin-top: 12px;
}

.list-card__actions a {
    padding-top: 4px;
    display: block;
    width: 100%;
    color: #facc15;
    text-decoration: none;
    border-top: 1px solid rgba(234, 179, 8, 0.3);
}

.list-card__actions a:hover {
    text-decoration: underline;
    color: #e0a800;
}
#see-more {
    width: 200px;
    min-height: 40px;
    display: block;
    margin: auto;      
    margin-bottom: 24px;
    background-color: #facc15;
    color: #3d3d3d;
    border: none;
    cursor: pointer;
    border-radius: 4px;
}
#element-counter{
    display: inline-flex;
    width: 100%;
    justify-content: flex-end;
    font-size: 12px;
    color: #666;
    text-align: right;
    margin: 4px 0 8px;
}
`;
