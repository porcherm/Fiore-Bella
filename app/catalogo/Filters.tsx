"use client";
import { useSearchParams } from "next/navigation";
import { categories, occasions, products } from "../../data/products";
import { Cards } from "../../components/Common";
import { WA } from "../../components/Contact";
import { useState } from "react";
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
export default function Filters() {
  const params = useSearchParams(),
    category = params.get("categoria"),
    occasion = params.get("ocasiao");
  const [query, setQuery] = useState("");
  function update(key: string, value: string) {
    const p = new URLSearchParams(params);
    if (value) p.set(key, value);
    else p.delete(key);
    window.history.replaceState(null, "", p.size ? "?" + p : "/catalogo");
  }
  const list = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!occasion || p.occasions.includes(occasion)) &&
      normalize(p.name).includes(normalize(query)),
  );
  return (
    <>
      <div className="filters">
        <label>
          Nome do produto
          <input
            type="search"
            value={query}
            placeholder="Buscar flores e presentes"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {[
          ["categoria", "Categoria", categories],
          ["ocasiao", "Ocasião", occasions],
        ].map(([k, title, options]) => (
          <label key={String(k)}>
            {title}
            <select
              value={params.get(String(k)) || ""}
              onChange={(e) => update(String(k), e.target.value)}
            >
              <option value="">Todas</option>
              {(options as string[]).map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        ))}
        <button
          className="more"
          onClick={() => {
            setQuery("");
            window.history.replaceState(null, "", "/catalogo");
          }}
        >
          Limpar filtros
        </button>
      </div>
      <p role="status">
        {list.length
          ? list.length === 1
            ? "1 produto"
            : list.length + " produtos"
          : category === "Plantas"
            ? "Ainda não há plantas cadastradas. Consulte as opções com a equipe."
            : "Nenhum produto encontrado. Experimente outro nome ou limpe os filtros."}
      </p>
      {list.length ? (
        <Cards list={list} />
      ) : (
        <WA product={category === "Plantas" ? "Plantas" : undefined} />
      )}
    </>
  );
}
