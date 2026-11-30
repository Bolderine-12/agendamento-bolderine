
(async function () {
  const config = window.SUPABASE_CONFIG;

  if (!config || !config.url || !config.anonKey) {
    console.error("Configuração do Supabase não encontrada.");
    return;
  }

  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

  script.onload = async function () {
    try {
      const supabase = window.supabase.createClient(
        config.url,
        config.anonKey
      );

      const { data, error } = await supabase
        .from("services")
        .select("name, price")
        .eq("active", true)
        .order("name");

      if (error) throw error;

      const sections = document.querySelectorAll(".section");
      const section = Array.from(sections).find(
        item => item.querySelector("h2")?.textContent.trim() === "Nossos serviços"
      );

      if (!section || !data) return;

      section.querySelectorAll(".service").forEach(item => item.remove());

      data.forEach(service => {
        const item = document.createElement("div");
        item.className = "service";

        const name = document.createElement("span");
        name.textContent = service.name;

        const price = document.createElement("span");
        price.className = "price";
        price.textContent = Number(service.price).toLocaleString(
          "pt-BR",
          { style: "currency", currency: "BRL" }
        );

        item.append(name, price);
        section.appendChild(item);
      });

    } catch (error) {
      console.error("Erro ao carregar serviços:", error);
    }
  };

  script.onerror = function () {
    console.error("Não foi possível carregar a biblioteca do Supabase.");
  };

  document.head.appendChild(script);
})();
