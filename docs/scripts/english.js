// Match each lesson, animation and decision by the existing module ID.
// The canonical answer keys, URLs and numerical settings are shared.
const english = [
  {
    lesson: {
      title: "Advanced RAG",
      level: "Advanced",
      desc: "Find the right passages and support each claim with a verifiable source.",
      story: [
        "Which renewal clause applies?",
        "A sales rep needs the notice period for contract A-17. The signed version says 60 days. An old template says 30. The assistant must cite the effective clause and flag any ambiguity.",
        "Inspect the ranked results first. If the correct source was retrieved but the answer is wrong, check which passages reached the model, in what order and with which dates.",
      ],
      defs: [
        [
          "Chunking",
          "Splitting documents into passages for indexing. Short chunks can lose context, while long ones can obscure the detail the query needs.",
          "Keep the contract ID, heading and table headers with each clause. Compare section-based chunks with fixed windows of 400 tokens.",
          "Overlap may return the same evidence multiple times. Deduplicate before measuring coverage.",
        ],
        [
          "Embedding",
          "A learned numerical representation of an input. An embedding model can place paraphrases close together even when they share no keywords.",
          "“End my subscription” might match “termination”. An exact code such as A-17 also benefits from lexical search.",
          "Query and document encoders must produce compatible vectors. Matching dimensions alone prove nothing.",
        ],
        [
          "Hybrid search and RRF",
          "Combine lexical ranking, such as BM25, with vector search. Reciprocal Rank Fusion adds 1 / (c + rank) for each list containing a document. Ranks start at 1.",
          "At c = 60, a result ranked second and third scores 1/62 + 1/63, which beats a single first-place result at 1/61.",
          "This is unweighted RRF. Weighted variants and candidate limits can change the result.",
        ],
        [
          "Reranking",
          "A second stage scores selected candidates again. A cross-encoder processes the query and each passage together to assess relevance.",
          "Retrieve 20 eligible passages, rerank them and submit the best four. Measure the quality gain and extra latency.",
          "A reranker cannot recover an absent passage. Check candidate recall first.",
        ],
        [
          "GraphRAG",
          "Graph-based retrieval uses entities and their relationships to connect evidence across documents.",
          "Trace an amendment from a company to its subsidiaries. Keep a source reference for every extracted relationship.",
          "An extracted edge is a claim. Verify its provenance, effective dates and direction before using it.",
        ],
        [
          "Cosine similarity",
          "The dot product divided by the product of two nonzero vectors’ Euclidean norms. Values range from −1 to 1.",
          "The vectors (1, 0) and (3, 4) have a dot product of 3 and lengths of 1 and 5, so their cosine similarity is 0.6.",
          "A similarity score is not a calibrated probability of correctness.",
        ],
        [
          "L2 normalization",
          "Divide a nonzero vector by its Euclidean length to obtain a unit vector pointing in the same direction.",
          "The vector (3, 4) becomes (0.6, 0.8). For unit vectors the dot product equals cosine similarity.",
          "A zero vector has no direction. Handle this case explicitly before dividing.",
        ],
      ],
      steps: [
        [
          "Query",
          "Resolve A-17 and the caller’s permissions while preserving the original wording.",
        ],
        [
          "Retrieve",
          "Filter by access and validity, then run lexical and vector searches.",
        ],
        [
          "Rank",
          "Fuse rankings, remove duplicate evidence and rerank against the question.",
        ],
        [
          "Answer",
          "Cite the applicable notice period. Request clarification if evidence is missing.",
        ],
      ],
      quiz: [
        "The exact clause is missing from the candidate set. What do you check first?",
        "LLM temperature",
        "Indexing, filters and retrieval",
        "Maximum response length",
        "Reranking and generation can only work with the passages available to them.",
      ],
      refs: [
        "Azure AI Search hybrid ranking",
        "Hybrid queries in Qdrant",
        "Cosine similarity in scikit-learn",
      ],
      qa: [
        [
          "How do you tell a retrieval error from a hallucination?",
          "I inspect the question, ranking and actual prompt. I replay it with the correct passage supplied. If that fixes the answer, I check recall and context limits. Otherwise I review how the model uses evidence.",
        ],
        [
          "How do you choose a chunk size?",
          "I compare section-based and fixed-size chunks on both local and cross-section questions, using similar context budgets. I measure evidence recall, faithful answers and latency.",
        ],
        [
          "Why combine BM25 and embeddings?",
          "BM25 helps with distinctive terms such as product codes. Embeddings help with paraphrases. I measure the contribution of each by query type and combine ranks when raw scores differ.",
        ],
        [
          "How do you switch embedding models in production?",
          "I build a parallel index using compatible encoders, compare offline results and replay permitted traffic. I switch gradually with a rollback path.",
        ],
        [
          "When is GraphRAG justified?",
          "When questions span related entities or need a global view. I compare its gains with a simpler baseline and include extraction and maintenance costs.",
        ],
        [
          "What should the assistant do when contracts disagree?",
          "Check the effective date, scope, amendments and signed status. Cite both sources and escalate unresolved conflicts instead of selecting the most similar number.",
        ],
        [
          "Is a cosine similarity of 0.82 enough to answer?",
          "I calibrate a threshold on labeled queries from the same domain and compare grounded answers, mistakes and refusals. Scores depend on the embedding model and corpus.",
        ],
        [
          "What if the closest passage has expired?",
          "Filter by the requested date and caller’s rights. Check the latest applicable amendment. If conflicts remain, cite them and request clarification.",
        ],
      ],
    },
    myth: [
      "Ariadne’s thread",
      "Ariadne gives Theseus a thread so he can retrace his path through the labyrinth. Follow each claim back to the passage that supports it.",
      "Can you find the exact clause behind the answer?",
    ],
    scene: {
      title: "Why do these phrases mean similar things?",
      lead: "A customer writes “I want to end my subscription.” The contract refers to termination. How do you find the relevant clause without matching words?",
      control: ["Angle between vectors"],
      steps: [
        [
          "Encode the query",
          "An embedding model represents the request numerically. To make the geometry visible, we use a horizontal unit vector.",
        ],
        [
          "Place the clause",
          "The second vector represents the clause. Move the slider to change the angle without changing the length.",
        ],
        [
          "Project onto the query",
          "The dashed line meets the horizontal axis at the cosine of the angle. At 90° it is zero. Beyond 90° it is negative.",
        ],
        [
          "Check the document",
          "A similar but obsolete clause could say 30 days instead of 60. Verify the contract, version and access rights before quoting it.",
        ],
      ],
      limit:
        "These coordinates illustrate geometry. A cosine score of 0.87 does not mean an 87% chance of being correct.",
    },
    scenario: {
      sector: "Procurement · Supplier contracts",
      title: "The notice period that changes everything",
      brief:
        "At 4 p.m. procurement must decide whether to renew a contract. Search returns 30 days. A lawyer remembers 60. The index was built yesterday.",
      constraint:
        "A complete rebuild takes four hours. The notice must go out by 5 p.m.",
      options: [
        [
          "Retrieve more passages from the same index",
          "The top result changes, but none of the copies is signed. Response time increases without resolving the discrepancy.",
        ],
        [
          "Withhold this answer and request the signed copy",
          "Legal finds an amendment in the document vault. A manual check takes time but prevents a decision based on an outdated clause.",
        ],
        [
          "Rebuild the entire index",
          "The deadline passes and the new run may still miss the amendment.",
        ],
      ],
      twist:
        "The signed PDF is a scan. Extraction produced zero characters but the pipeline recorded a successful run.",
      action:
        "Refer the urgent decision to legal. Add readability and length checks, route scans separately and reconcile the index with the signed contract inventory.",
      gate: "Replay known amendments, confirm the applicable clause and date, and test abstention when the signed version is missing.",
      note: "Better ranking cannot retrieve an unindexed document. Retrieval quality also depends on the team that owns the inventory.",
    },
  },
  {
    lesson: {
      title: "LLM evaluation",
      level: "Advanced",
      desc: "Measure faithfulness, identify unsupported claims and compare model versions.",
      story: [
        "Can you verify the financial summary?",
        "The summary says sales rose 8% because of the German market. The report confirms the increase but gives no reason. How do you spot the invented detail?",
        "Separate the change from the explanation. Check each claim against the source and rewrite the sentence without assigning a cause.",
      ],
      defs: [
        [
          "Evaluation set",
          "A collection of representative inputs with expected outcomes, evidence or grading criteria, used to compare systems under controlled conditions.",
          "Include questions with missing evidence, conflicting dates and valid reasons to abstain.",
          "Keep a held-out set. Repeatedly adjusting prompts against every example biases the final estimate.",
        ],
        [
          "Recall@k and MRR",
          "Recall@k divides the number of relevant items in the first k results by all known relevant items. Mean reciprocal rank averages the inverse rank of the first relevant result over queries.",
          "With relevant documents at ranks 2, 4 and 7, recall@4 is 2/3 and reciprocal rank is 1/2.",
          "Define how to handle queries with no known positives and cutoffs. A missing hit contributes zero reciprocal rank.",
        ],
        [
          "Faithfulness and groundedness",
          "Faithfulness checks whether the supplied context supports the generated claims. A claim-level score can divide supported claims by all claims made.",
          "An 8% increase is supported. Adding an undocumented reason gives one supported claim out of two.",
          "An empty answer has no claims to score. Report abstentions separately.",
        ],
        [
          "LLM as a judge",
          "A model grades another output against a rubric and, where available, reference material.",
          "Compare automatic judgments against independent reviewers on a stratified sample and inspect disagreements.",
          "Control for order, verbosity and model preferences. Repeat critical comparisons with human reviewers.",
        ],
        [
          "Regression testing",
          "Replay a stable suite after a change to detect previously working behaviors that have deteriorated.",
          "When switching the index, test numeric citations and refusals alongside average relevance.",
          "A stable mean can hide losses in rare cases. Inspect changes per slice.",
        ],
        [
          "Atomic claim",
          "A proposition that can be checked independently against a source.",
          "“Average order value rose 5% because of a campaign” makes a quantitative claim and a causal one.",
          "Keep the unit, scope and period attached to each claim.",
        ],
        [
          "Fact coverage",
          "The share of distinct expected facts correctly stated in an answer.",
          "Reporting revenue and growth, but omitting margin, covers two of three expected facts.",
          "Repeated statements do not increase coverage. Define importance weights before scoring if required.",
        ],
      ],
      steps: [
        [
          "Reference",
          "Define expected facts and acceptable refusals before running the evaluation.",
        ],
        [
          "Run",
          "Replay the same inputs with each candidate and record the full configuration.",
        ],
        [
          "Grade",
          "Check claim support, correctness, missing facts, cost and latency.",
        ],
        [
          "Decide",
          "Review failures with domain experts and enforce the release criteria.",
        ],
      ],
      quiz: [
        "An answer matches an obsolete source exactly. What follows?",
        "It is faithful to that source but may be wrong.",
        "It must be correct.",
        "The model must have hallucinated.",
        "Faithfulness concerns the supplied evidence. Correctness also depends on whether the source is valid.",
      ],
      refs: ["RAG evaluation with MLflow", "Faithfulness in Ragas"],
      qa: [
        [
          "How do you reduce hallucinations in production?",
          "I improve evidence retrieval, request citations, check critical claims and allow abstention when sources are insufficient. Then I replay failures as regression cases.",
        ],
        [
          "What role does MLflow play in a GenAI project?",
          "It helps trace calls, compare experiments and evaluate outputs. I connect prompts, models, data versions and quality metrics while limiting sensitive payloads.",
        ],
        [
          "The average rises from 82% to 85%. Would you deploy?",
          "I review paired differences, sample size, uncertainty, severe errors and cost. A small average gain does not justify breaking a critical workflow.",
        ],
        [
          "How do you evaluate an answer with several valid formulations?",
          "I define required facts, prohibited claims and quality criteria. I use independent reviewers to calibrate a rubric and investigate disagreement.",
        ],
        [
          "How can MRR improve while recall drops?",
          "The first relevant passage can move to rank one while other necessary passages fall outside the cutoff. The two metrics measure different properties.",
        ],
        [
          "How do you assess abstention?",
          "I label answerability independently, distinguish appropriate refusals from missed answers and measure the risk among responses actually delivered.",
        ],
        [
          "How can a faithful answer be wrong?",
          "It may quote an outdated report perfectly. I verify the period and scope before checking against an independent source.",
        ],
        [
          "How do you evaluate an assistant that refuses too often?",
          "I separate answerable and unanswerable requests, then measure unnecessary refusals in one group and unsupported answers in the other.",
        ],
      ],
    },
    myth: [
      "The scales of Themis",
      "Weigh each claim separately. A polished answer can contain a number unsupported by its source. Assess clarity, faithfulness and factual accuracy separately.",
      "What is a strong average worth if one critical figure is invented?",
    ],
    scene: {
      title: "Where did that number come from?",
      lead: "The report states €12 million in sales, 8% growth and a stable margin. The summary attributes the growth to Italy. Is it ready for publication?",
      control: [
        "Summary content",
        "Two supported facts",
        "All three facts",
        "All three facts and an invented cause",
        "No claims",
      ],
      steps: [
        [
          "Read the source",
          "The report gives three facts and no country-level explanation. Those three facts are the target set for this exercise.",
        ],
        [
          "Separate claims",
          "“Sales grew because of Italy” adds a causal claim to a statement about growth. Check these independently.",
        ],
        [
          "Find the evidence",
          "Match each claim to the report. An undocumented cause is unsupported here, even if it might be true elsewhere.",
        ],
        [
          "Compare the scores",
          "Select two correct facts. Faithfulness reaches 100% but the margin is missing. With no claims, faithfulness is undefined.",
        ],
      ],
      limit:
        "Coverage uses three equally weighted facts. Faithfulness checks support in the supplied report, which may itself contain errors.",
    },
    scenario: {
      sector: "Finance · Reporting",
      title: "The summary everyone prefers",
      brief:
        "The product director wants to launch before close. Analysts prefer the new style in 36 out of 50 comparisons. Three of the 50 summaries reverse the sign of a change.",
      constraint:
        "Two analysts are available for one hour. No inaccurate numerical commentary may reach clients.",
      options: [
        [
          "Keep the previous model through close",
          "The known regression is avoided, but the old version still requires numerical checks and the expected time savings are delayed.",
        ],
        [
          "Launch on the majority preference",
          "Reviewers like the style, yet three changes in the sample have the wrong sign. Preference alone does not protect readers.",
        ],
        [
          "Restrict the model to drafts and reconcile figures",
          "Analysts retain control. Comparison with original cells blocks detected discrepancies, while exceptions slow the affected reports.",
        ],
      ],
      twist:
        "All three errors involve negatives shown in parentheses. The parser converts them to positive numbers before generation.",
      action:
        "Fix parsing and preserve each figure, unit and reporting period. Have analysts approve drafts and evaluate style separately from numeric accuracy.",
      gate: "Test fresh tables with negative numbers, missing cells and mixed currencies. Retain human review if any sign errors remain.",
      note: "An average preference score can hide a rare failure with severe business consequences.",
      real: [
        "OpenAI · April 2025",
        "On April 28, OpenAI began rolling back a GPT-4o update that had made the model excessively agreeable. Its report describes why the behavioral change escaped review.",
      ],
    },
  },
  {
    lesson: {
      title: "AI agents",
      level: "Advanced",
      desc: "Coordinate tools, manage execution state and resume work without duplicating side effects.",
      story: [
        "Should this order be refunded?",
        "A customer asks for a refund after delivery. The agent checks the order and return policy. An adviser must approve any exception.",
        "Read the order first. Separate the proposal from execution and bind approval to a specific amount and recipient. Reconcile uncertain outcomes.",
      ],
      defs: [
        [
          "Execution graph",
          "Nodes perform work and edges determine which steps run next. Conditional edges can select a branch from the current state.",
          "Check eligibility before routing a request to an adviser or returning a standard answer.",
          "Loops require an exit condition and a budget for time and calls.",
        ],
        [
          "Tool calling and MCP",
          "Tool calling lets a model propose a structured operation. Model Context Protocol standardizes how applications discover and use capabilities exposed by servers.",
          "A client discovers an order lookup tool. The application validates the proposed arguments before calling it.",
          "A valid tool schema grants no authority. The service must verify the caller’s permissions.",
        ],
        [
          "State and checkpoints",
          "State contains the data needed by the workflow. A checkpoint persists a snapshot that can be used to resume execution.",
          "Save the order reference and approval state before waiting for a human.",
          "A resumed node may execute again. Protect operations that happen before an interruption.",
        ],
        [
          "Idempotency",
          "Repeated requests for the same operation have the same intended effect as one request under the service contract.",
          "Reuse a stable operation reference when reconciling a payment request after a timeout.",
          "Check key lifetime, scope and parameter matching. The provider may cache an error response.",
        ],
        [
          "Human oversight",
          "A person reviews a consequential action before the service commits it.",
          "Show the amount, customer, evidence and consequences before accepting an exceptional refund.",
          "If any approved parameter changes, require a new decision.",
        ],
        [
          "Reconciliation",
          "Compare local state with an authoritative source to resolve uncertainty or inconsistency.",
          "Locate a receipt at the payment provider before retrying an interrupted operation.",
          "An absent record in a delayed export does not prove that the action failed.",
        ],
        [
          "Side effect",
          "An observable change outside the calculation, such as sending a message or recording an order.",
          "Recomputing a discount does not charge a customer. Issuing a refund changes external state.",
          "Store a business identifier across retries, even when execution IDs change.",
        ],
      ],
      steps: [
        ["Request", "Identify the customer, order and requested remedy."],
        [
          "Read",
          "Fetch only the permitted order data and the applicable policy.",
        ],
        [
          "Review",
          "Check permissions, amount and any required human approval.",
        ],
        [
          "Execute",
          "Use a stable operation key and reconcile the provider’s outcome.",
        ],
      ],
      quiz: [
        "The service may already have refunded the customer. How do you resume?",
        "Generate a fresh key on each attempt",
        "Ask the LLM to infer the status",
        "Check the status and reuse the operation reference",
        "Verify the payment state before retrying. Follow the provider’s idempotency contract.",
      ],
      refs: ["LangGraph interrupts", "MCP tools", "Stripe idempotent requests"],
      qa: [
        [
          "When would you choose a workflow over an autonomous agent?",
          "For predictable rules, a workflow is easier to audit. I introduce model-driven choices where uncertainty justifies extra latency, cost and risk.",
        ],
        [
          "How do you prevent an agent loop?",
          "I bound calls, time and spend, track repeated actions and stop when no progress is being made. I define a safe exit for unresolved work.",
        ],
        [
          "How do MCP and tool calling differ?",
          "Tool calling is a model interaction pattern. MCP is a protocol between clients and servers. An application can use either independently or combine them.",
        ],
        [
          "What can go wrong after resuming an interrupted graph?",
          "A node may restart, permissions may have changed and an external effect may already have happened. I revalidate and reconcile before continuing.",
        ],
        [
          "How do you evaluate multiple agents?",
          "I measure task success against a single-agent baseline, then examine handoffs, duplicated work, errors, cost and end-to-end latency.",
        ],
        [
          "How do you test an API with no total count?",
          "I follow the documented pagination contract and test empty pages, duplicates, repeated cursors, short pages and bounded termination.",
        ],
        [
          "Can a checkpoint prevent duplicate payments?",
          "A failure can occur after the external write but before the checkpoint. I combine business keys, provider safeguards and reconciliation.",
        ],
        [
          "What if the amount changes after approval?",
          "I bind approval to the exact parameters. A change requires a new decision after reconciling any outstanding operation.",
        ],
      ],
    },
    myth: [
      "The winged sandals of Hermes",
      "Hermes carries messages between the gods. When an agent passes a request to a tool, check the destination, arguments and authority of the person who requested it.",
      "What evidence rules out a second refund after a retry?",
    ],
    scene: {
      title: "One refund, two attempts",
      lead: "Hermes sends a €150 request. The connection drops before the store replies. What should the agent do?",
      control: [
        "Evidence after the timeout",
        "Receipt found",
        "Status still unknown",
        "Confirmed failure without a charge",
      ],
      steps: [
        [
          "Identify the operation",
          "An adviser approves €150 for order 42. Record a unique reference tied to the amount, currency and recipient.",
        ],
        [
          "Send the request",
          "The payment service receives the request but the response is lost. No reply tells us nothing about the actual outcome.",
        ],
        [
          "Reconcile the records",
          "Query the provider using the original reference. A receipt, unknown status and confirmed failure require different decisions.",
        ],
        [
          "Decide whether to resume",
          "Return the receipt or keep the transaction pending. After a confirmed failure without effects, recheck authorization and follow the provider’s retry policy.",
        ],
      ],
      limit:
        "This is a simulation. A provider may cache errors, expire keys or cover only certain calls. A checkpoint alone cannot guarantee exactly-once execution.",
    },
    scenario: {
      sector: "Retail · Customer service",
      title: "The customer is still waiting for €150",
      brief:
        "During a sale the payment provider stops responding. The agent has sent 14 refund requests. Advisers see “pending” and customers are calling back.",
      constraint:
        "The team only has an export with a 15-minute delay. A duplicate refund is difficult to recover.",
      options: [
        [
          "Resubmit all 14 under new references",
          "The provider may treat the new keys as fresh instructions and process a refund twice.",
        ],
        [
          "Pause writes and reconcile receipts",
          "The queue grows, but the original references let you isolate unresolved transactions.",
        ],
        [
          "Transfer all calls to advisers",
          "The phone queue grows. Without shared references an adviser could resubmit an already approved transaction.",
        ],
      ],
      twist:
        "The export contains 11 receipts and two explicit rejections. One request has no reliable status.",
      action:
        "Attach the 11 receipts, explain the two rejections and investigate the remaining request. Brief advisers and set the next customer update time.",
      gate: "Simulate concurrent retries, a timeout after a write and an expired approval. Check receipts and confirm that one intent cannot trigger two payments.",
      note: "LLM-based agents are evolving quickly. Start with a deterministic workflow for explicit rules. Expand autonomy only when measured outcomes justify the latency, cost and risk.",
    },
  },
  {
    lesson: {
      title: "Machine learning",
      level: "Fundamentals",
      desc: "Choose useful metrics, prevent data leakage and set decision thresholds.",
      story: [
        "Which customers might cancel?",
        "Of 10,000 subscriptions, only 2% end next month. Predicting that everyone will stay yields 98% accuracy while missing every cancellation.",
        "Compare against this baseline and evaluate the number of cases the team can actually handle. Only include features available at prediction time.",
      ],
      defs: [
        [
          "Supervised learning",
          "Learning a mapping from inputs to known target values by minimizing a training objective.",
          "Use past subscription histories and subsequent cancellation labels to predict future churn.",
          "Labels arrive with a delay. A recent customer may still be inside the observation window.",
        ],
        [
          "Data leakage",
          "Information unavailable at the point of prediction, or belonging to the evaluation data, affects training or model selection.",
          "Remove a closure code recorded after cancellation. Fit preprocessing on each training fold only.",
          "Repeated records from one person can cross the split even if all future fields were removed.",
        ],
        [
          "Cross-validation",
          "Estimate performance using several training and validation partitions of the development data.",
          "Split by customer for repeated purchases or use forward splits for time series.",
          "Random folds can mix future and past. Match the split to the way the model will be used.",
        ],
        [
          "Precision, recall and F1",
          "Precision is the share of alerts that are correct. Recall is the share of true cases detected. F1 is their harmonic mean when defined.",
          "Eight true alerts among ten predictions and sixteen real cases give 80% precision, 50% recall and about 61.5% F1.",
          "When a denominator is zero, disclose the convention used. F1 ignores true negatives.",
        ],
        [
          "Bias and overfitting",
          "A systematic modeling error can cause underfitting. Overfitting occurs when a model fits training details that do not generalize.",
          "If training performance improves but validation degrades, inspect leakage, sample size and regularization.",
          "Statistical bias and unequal performance across populations are separate questions. Examine both.",
        ],
        [
          "Decision threshold",
          "The cutoff that turns a score into an action. Define how ties are handled.",
          "With an inclusive 50% cutoff, a score of exactly 50% triggers an alert.",
          "Choose the threshold on validation data. Protect the final test set.",
        ],
        [
          "Error cost",
          "The weighted sum of the consequences of different mistakes in a stated setting.",
          "Three false alerts at €4 and two missed cases at €15 cost €42.",
          "Include operational capacity and reassess costs when workloads change.",
        ],
      ],
      steps: [
        [
          "History",
          "Construct a snapshot containing only information available at decision time.",
        ],
        [
          "Train",
          "Train a simple baseline and fit preprocessing inside the pipeline.",
        ],
        ["Validate", "Choose a threshold based on costs and team capacity."],
        [
          "Test",
          "Evaluate once on untouched data from a representative period.",
        ],
      ],
      quiz: [
        "Why can 98% accuracy be useless?",
        "The model must be overfitted.",
        "It may always predict the majority class.",
        "The threshold must be too low.",
        "If only 2% of customers leave, a constant prediction misses every cancellation.",
      ],
      refs: [
        "Common pitfalls in scikit-learn",
        "Cross-validation in scikit-learn",
        "Decision thresholds in scikit-learn",
      ],
      qa: [
        [
          "How do you choose a classification threshold?",
          "I estimate costs for both error types, sweep candidate thresholds on validation data and check daily operational capacity before testing independently.",
        ],
        [
          "When do you prefer a precision-recall curve?",
          "When the positive class is rare and false alarms matter. I report prevalence because it affects the baseline precision.",
        ],
        [
          "How do you spot data leakage?",
          "I reconstruct the decision timeline, inspect feature provenance, group related rows and fit transformations inside the training split.",
        ],
        [
          "How does data drift differ from concept drift?",
          "Data drift changes the input distribution. Concept drift changes how outcomes depend on inputs. Confirming the latter usually requires labels.",
        ],
        [
          "How do you investigate bias across two populations?",
          "I compare subgroup metrics and their uncertainty, check representation and annotation quality, then test a correction on held-out examples with the affected stakeholders.",
        ],
        [
          "Why calibrate a probability?",
          "A well-calibrated score of 0.7 should correspond to roughly 70% positives among comparable predictions. This matters when scores drive cost-sensitive decisions.",
        ],
        [
          "Is higher precision sufficient for release?",
          "I examine missed cases as well. One correct alert for five real emergencies gives 100% precision and only 20% recall.",
        ],
        [
          "Why keep a test set after selecting a threshold?",
          "The validation set influenced that choice. I freeze the decision rule before measuring its performance on independent examples.",
        ],
      ],
    },
    myth: [
      "Daedalus’s labyrinth",
      "After many trips through one labyrinth, you can memorize the turns. Test a new route to see whether the model has learned a transferable rule.",
      "Which examples will you reserve for the final test?",
    ],
    scene: {
      title: "Who gets an alert?",
      lead: "Five of twenty support cases are urgent. A false alarm costs €4 and a missed case costs €15. Which threshold should you choose?",
      control: ["Alert threshold"],
      steps: [
        [
          "Read the scores",
          "Each row represents a group with known ground truth. Scores increase from left to right.",
        ],
        [
          "Choose the cutoff",
          "Any score at or above the threshold triggers an alert. A tie counts as an alert.",
        ],
        [
          "Inspect the mistakes",
          "Urgent cases left of the line are missed. Ordinary cases on or beyond it create unnecessary work. Move the cutoff to compare these errors.",
        ],
        [
          "Price the tradeoff",
          "Multiply each error count by its cost and add the results. Compare 30%, 50% and 80%. Validate the selected threshold independently.",
        ],
      ],
      limit:
        "Costs are illustrative. Scores need not be calibrated probabilities. Points are staggered vertically to keep them visible.",
    },
    scenario: {
      sector: "Logistics · Delivery",
      title: "The accurate model that misses every delay",
      brief:
        "Validation accuracy is 97%. Among the latest 1,000 parcels, 30 arrived late and none was flagged. The team can call 40 customers daily.",
      constraint:
        "Unnecessary calls cost time. Customers who receive no warning may miss appointments.",
      options: [
        [
          "Keep the 97% model",
          "Always predicting on-time delivery would also achieve 97%. Recall for late parcels remains zero.",
        ],
        [
          "Flag every parcel in one area",
          "You may catch more cases, but the queue could exceed the daily limit and leave later cases unhandled.",
        ],
        [
          "Evaluate the top 40 scores each day",
          "The metric reflects real capacity. You still need to cover smaller branches and set a minimum threshold on quiet days.",
        ],
      ],
      twist:
        "The training data includes a scan time recorded after the call decision.",
      action:
        "Reconstruct features available at decision time. Retrain, validate chronologically and test on later days.",
      gate: "Compare delays detected per 40 calls, unnecessary calls and results by branch against manual triage. Define how to break ties.",
      note: "High overall accuracy says little about outcomes for the people the service is meant to help.",
    },
  },
  {
    lesson: {
      title: "Deep learning",
      level: "Fundamentals",
      desc: "Understand how neural networks learn and how Transformers use attention.",
      story: [
        "How do you classify ambiguous support tickets?",
        "“My card works, but not abroad.” A keyword filter may pick up “works” and ignore the restriction. A contextual model can use the entire sentence.",
        "Collect contrasting examples, keep a separate test set for negation and review the errors before adding complexity.",
      ],
      defs: [
        [
          "Tokenization",
          "A tokenizer maps text to a sequence of vocabulary IDs. A token can correspond to a word, a fragment or another unit.",
          "Inspect how the chosen tokenizer handles product codes and accented words before sizing a prompt.",
          "Token counts depend on the exact tokenizer and message format. Count the final serialized input.",
        ],
        [
          "Networks and activations",
          "Layers transform representations. Nonlinear activation functions allow a network to learn relationships beyond a single affine transformation.",
          "A classifier can combine payment terms, location and negation when assigning a ticket category.",
          "Layer count alone tells you little about generalization. Compare with a baseline.",
        ],
        [
          "Loss and backpropagation",
          "A loss measures the training error. Backpropagation uses the chain rule to compute derivatives with respect to trainable parameters.",
          "Run a forward pass, compute loss, call backward and let the optimizer update weights.",
          "Gradients accumulate by default in PyTorch. Clear them unless accumulation is deliberate.",
        ],
        [
          "Attention and Transformers",
          "Each query is compared with keys. A softmax over scaled scores supplies weights for a sum of the corresponding values.",
          "A representation of “works” can incorporate “not” if the attention mask permits that connection.",
          "Attention weights alone do not establish which word caused a decision.",
        ],
        [
          "Regularization",
          "Techniques such as weight decay, dropout and early stopping can improve generalization by limiting overfitting.",
          "Track validation loss and preserve a checkpoint selected before the final test.",
          "Excessive regularization can hurt both training and validation.",
        ],
        [
          "Softmax",
          "Convert scores into positive weights that sum to one by dividing each exponential by the sum of all exponentials.",
          "Three equal logits give one third each, even if all are negative.",
          "Subtract the maximum score before exponentiation to improve numerical stability.",
        ],
        [
          "Causal mask",
          "An attention mask that prevents a position from using future tokens in an autoregressive sequence.",
          "In “The train arrives”, the position of “train” sees “The” and “train” but cannot use “arrives”.",
          "The illustration assumes one token per word for clarity. Real tokenization can differ.",
        ],
      ],
      steps: [
        ["Text", "Tokenize the input and retain position information."],
        [
          "Context",
          "Use self-attention and feed-forward layers to build contextual representations.",
        ],
        ["Predict", "Compute class scores and apply the decision rule."],
        [
          "Learn",
          "Compute the loss, obtain gradients and update the trainable parameters.",
        ],
      ],
      quiz: [
        "What does loss.backward() compute in PyTorch?",
        "A weight update",
        "Validation accuracy",
        "Gradients of the loss",
        "Backpropagation computes gradients. The optimizer performs the parameter update.",
      ],
      refs: [
        "Optimization with PyTorch",
        "Transformers by Hugging Face",
        "Vaswani et al., Attention Is All You Need, section 3.2",
      ],
      qa: [
        [
          "Explain attention in your own words.",
          "A query scores the available keys. The resulting normalized weights determine how much of each value contributes to the output.",
        ],
        [
          "What does the learning rate do?",
          "It scales the size of optimizer updates. Too large a step can destabilize training and too small a step can make progress slow.",
        ],
        [
          "Why clear gradients in PyTorch?",
          "Backward calls add to existing gradients. I clear them between independent updates and keep them only during planned gradient accumulation.",
        ],
        [
          "How does an encoder differ from a causal decoder?",
          "A bidirectional encoder can use context on both sides. A causal decoder attends to the current and previous tokens when predicting the next token.",
        ],
        [
          "How do model.eval() and no_grad() differ?",
          "Evaluation mode changes behavior in modules such as dropout. The no_grad context disables gradient recording. I often use both for inference.",
        ],
        [
          "How do you debug a network that is not learning?",
          "I try to overfit a tiny clean batch, inspect labels and loss, then check gradient flow, learning rate and whether parameters actually change.",
        ],
        [
          "Why scale attention scores by the square root of the key dimension?",
          "With independent, centered components of unit variance, dot-product variance grows with dimension. Scaling helps avoid a saturated softmax.",
        ],
        [
          "What happens if you add 100 to every score?",
          "Softmax is mathematically unchanged because the shared exponential factor cancels. I subtract the largest score for numerical stability.",
        ],
      ],
    },
    myth: [
      "Athena’s owl",
      "Athena’s owl represents wisdom. Change a detail in the input and observe how the prediction responds.",
      "Does the model distinguish “payment accepted” from “payment not accepted”?",
    ],
    scene: {
      title: "Where does attention go?",
      lead: "In “The train arrives”, how can one attention head combine the available information at the position of “arrives”?",
      control: ["Scaled score for “train”"],
      steps: [
        [
          "Select a position",
          "We consider one causal head at “arrives”. Each word represents a token, and this position can attend to all three tokens including itself.",
        ],
        [
          "Compare queries and keys",
          "The dot products are already scaled by the square root of the key dimension. “The” scores 0 and “arrives” scores 1. Change the score for “train”.",
        ],
        [
          "Normalize with softmax",
          "Exponentiate each score and divide by their sum. The weights add up to one before rounding. Adding the same constant to every score leaves them unchanged.",
        ],
        [
          "Combine the values",
          "Multiply the weights by the example values 1, 4 and 2. As “train” receives more weight, the output approaches 4.",
        ],
      ],
      limit:
        "This is one output coordinate without dropout or final projection. Attention weights describe neither causal importance nor the probability of generating a word.",
    },
    scenario: {
      sector: "Manufacturing · Quality inspection",
      title: "The model is picking up reflections",
      brief:
        "A neural network detects scratches on a production line. Night-shift rejections double after a camera change. The supplier immediately suggests retraining.",
      constraint:
        "The line must stay open. Only a sample can receive full manual inspection.",
      options: [
        [
          "Restore the validated camera settings and compare images",
          "Throughput briefly drops. Paired photos of the same item help distinguish genuine faults from changes in lighting.",
        ],
        [
          "Raise the threshold to reduce rejections",
          "The queue gets shorter. Actual scratches might be missed before anyone has quantified that risk.",
        ],
        [
          "Retrain on automatic rejections",
          "The current predictions become labels for the next model, potentially reinforcing a systematic error.",
        ],
      ],
      twist:
        "New lighting causes a reflection. A small batch also has real scratches. Both problems are present.",
      action:
        "Quarantine suspect batches under the quality procedure. Review a sample of accepted and rejected items by shift and camera.",
      gate: "Have quality staff approve an independent test by capture condition. Measure missed defects, false rejections and review workload.",
      note: "Inspect raw inputs when conditions change before concluding that the model needs retraining.",
      real: [
        "Google Research · Field study",
        "A study in eleven clinics in Thailand found a gap between a deep learning system’s image quality requirements and field conditions. This clinical study is separate from the manufacturing simulation.",
      ],
    },
  },
  {
    lesson: {
      title: "Fine-tuning",
      level: "Advanced",
      desc: "Adapt a model using LoRA, QLoRA and preference data.",
      story: [
        "How do you standardize product listings?",
        "An e-commerce team turns supplier descriptions into structured listings. Prices change daily. The writing style, output format and normalization rules change less frequently.",
        "Look up current prices when needed. Compare a prompt and a template with fine-tuning for stable writing conventions.",
      ],
      defs: [
        [
          "Supervised fine-tuning (SFT)",
          "Train a pretrained model on examples of the inputs and responses you want it to produce.",
          "Pair supplier descriptions with approved listings and explicit examples of missing fields.",
          "Split by product family or supplier to avoid evaluating near duplicates.",
        ],
        [
          "PEFT and LoRA",
          "Parameter-efficient fine-tuning updates a subset of the model or added parameters. LoRA learns a low-rank weight update while freezing the base projection.",
          "Adapt selected projections with small trainable matrices and retain the original base checkpoint.",
          "Target modules and rank affect quality. Compare configurations under a consistent evaluation protocol.",
        ],
        [
          "QLoRA",
          "Train low-rank adapters while keeping a quantized base model frozen. The original paper uses a 4-bit base representation.",
          "Use a smaller base footprint to fit adaptation into a constrained GPU budget.",
          "Activations, adapters and optimizer states still need memory. Compute precision may differ from storage precision.",
        ],
        [
          "Direct Preference Optimization (DPO)",
          "Fit a policy to preferred and rejected completions for the same prompt, using a reference policy in the standard formulation.",
          "Reviewers select the listing that follows the evidence and avoids unsupported claims.",
          "Check whether reviewers favor length or tone over factual correctness.",
        ],
        [
          "Catastrophic forgetting",
          "Learning a new task can degrade capabilities acquired earlier.",
          "Track both the target format and performance on existing support and reasoning tasks.",
          "A frozen base is recoverable. The combined model can still regress when the adapter is active.",
        ],
        [
          "Matrix rank",
          "The dimension of the span of a matrix’s columns. A product with inner dimension r has rank at most r.",
          "A matrix with exactly two identical nonzero columns has rank one.",
          "The chosen adapter rank is an upper bound on the update’s effective rank.",
        ],
        [
          "Frozen weights",
          "Parameters excluded from optimization that still take part in the forward pass.",
          "Keep the base projection fixed and save the learned adapter matrices.",
          "Record the exact base model, tokenizer and settings required to load the adapter.",
        ],
      ],
      steps: [
        ["Baseline", "Test a template and a prompt with the current catalog."],
        ["Data", "Deduplicate examples and isolate the evaluation set."],
        [
          "Adapt",
          "Train the adapter and record the base revision, rank and objectives.",
        ],
        [
          "Compare",
          "Review factual errors, consistency, cost and retained capabilities.",
        ],
      ],
      quiz: [
        "How should you handle prices that change hourly?",
        "Look up the catalog when the request arrives",
        "Run DPO every hour",
        "Raise the LoRA rank",
        "A versioned catalog is the source of truth for frequently changing prices.",
      ],
      refs: [
        "LoRA with Hugging Face",
        "Quantization with PEFT",
        "DPO with TRL",
        "Hu et al., LoRA, section 4",
      ],
      qa: [
        [
          "When would you move from prompting to fine-tuning?",
          "After a baseline shows a persistent, well-defined behavior gap, representative data is available and the measured gain justifies maintenance.",
        ],
        [
          "How do you choose the LoRA rank?",
          "I hold data and target layers constant, sweep several ranks and select the smallest one meeting quality and resource constraints.",
        ],
        [
          "What is the difference between LoRA and QLoRA?",
          "LoRA describes a low-rank update. QLoRA trains adapters through a frozen quantized base to reduce the memory occupied by the original weights.",
        ],
        [
          "SFT or DPO, how do you decide?",
          "I use SFT for high-quality target responses and DPO for reliable pairwise preferences. I compare both against the same baseline.",
        ],
        [
          "Why might a 4-bit base still run out of GPU memory?",
          "Activations, gradients for trainable parameters, optimizer states and temporary buffers can dominate. I measure peak allocation at the intended batch size and context length.",
        ],
        [
          "How do you validate an adapter before shipping?",
          "I check compatibility with the base revision, compare with and without the adapter, review regressions and confirm rollback under realistic traffic.",
        ],
        [
          "How many parameters does LoRA add to a rectangular projection?",
          "For an m by n projection the two matrices have shapes r by n and m by r. This adds r × (m + n) weights before biases.",
        ],
        [
          "Can the trainable parameter count predict training memory?",
          "It describes part of the gradients and optimizer state. I also account for frozen weights, activations, buffers and numerical formats, then measure the peak.",
        ],
      ],
    },
    myth: [
      "Apollo’s lyre",
      "A lyre is tuned by changing string tension. With LoRA, a small trainable update adapts a frozen base projection.",
      "What is the smallest rank that preserves performance on new examples?",
    ],
    scene: {
      title: "How many weights need to change?",
      lead: "You are adapting a projection with 4,096 inputs and outputs to classify travel requests. What does the LoRA rank change?",
      control: ["Adapter rank"],
      steps: [
        [
          "Freeze the projection",
          "W has 4,096 × 4,096 entries. Its original weights stay fixed throughout adaptation.",
        ],
        [
          "Reduce the dimension",
          "A maps an input vector of size 4,096 into r dimensions. The number of rows depends on the selected rank.",
        ],
        [
          "Expand the result",
          "B maps those r components back to 4,096 outputs. The product B × A has rank at most r.",
        ],
        [
          "Add the correction",
          "The new projection is W + s × B × A, where s is a scale factor. Double the rank and check the number of trainable weights.",
        ],
      ],
      limit:
        "Matrix shapes are schematic. The calculation covers one square projection with no bias or other trainable weights. Test quality independently.",
    },
    scenario: {
      sector: "Insurance · Customer correspondence",
      title: "An adapter that misses exceptions",
      brief:
        "A LoRA adapter improves format compliance from 81 to 96 responses out of 100. On a separate set of 20 complex claims, correct answers fall from 17 to 13.",
      constraint:
        "The team wants faster drafting. Claims specialists remain responsible for coverage decisions.",
      options: [
        [
          "Double the rank in the next run",
          "This adds parameters, but there is no evidence that capacity caused the failures.",
        ],
        [
          "Use the adapter only to format drafts",
          "Specialists still validate the substance. Time savings are smaller, and reviewers must check that phrasing preserves the facts.",
        ],
        [
          "Roll out using format compliance alone",
          "Letters look more consistent. The complex sample has a net loss of four correct responses.",
        ],
      ],
      twist:
        "The training set contains near-duplicate letters from the same files and very few reasoned denials.",
      action:
        "Deduplicate by case before splitting. Improve exception coverage and compare the base model, a template and several ranks on identical inputs.",
      gate: "Blind-review new claims with specialists. Record factual errors, shifts in meaning and editing time separately.",
      note: "Twenty difficult cases are an early warning. They cannot establish a precise risk estimate for the entire customer population.",
    },
  },
  {
    lesson: {
      title: "GPU inference",
      level: "Expert",
      desc: "Estimate memory use and balance throughput against response time.",
      story: [
        "Why does the first token take so long?",
        "A writing assistant responds quickly to short requests in the morning. The delay spikes when people paste lengthy documents, even though GPU utilization looks high.",
        "Break the delay into queueing, prompt processing and decoding. Compare request lengths, concurrent work and cache pressure.",
      ],
      defs: [
        [
          "Prefill and decoding",
          "Prefill processes the input context. During autoregressive decoding, new tokens are generated using the context accumulated so far.",
          "A long document can increase prefill time even if the answer is only one sentence.",
          "Queueing and network delays can affect user-visible latency independently of model compute.",
        ],
        [
          "TTFT and TPOT",
          "Time to first token measures the wait for the first generated token. Time per output token often averages subsequent decoding time over the remaining output intervals.",
          "If the first token arrives at 1 s and token 11 at 3 s, the ten intervals average 200 ms.",
          "Specify the measurement boundary. With one output token the mean over subsequent intervals is undefined.",
        ],
        [
          "KV cache",
          "An attention cache stores keys and values from processed tokens so later decoding steps can reuse them.",
          "For this dense example the cache adds 128 KiB per active token across all layers.",
          "Prefix sharing, sliding windows and cache quantization change the memory model.",
        ],
        [
          "Continuous batching",
          "A serving engine can add waiting sequences to a running batch as others finish, keeping resources busy.",
          "When a short response finishes, another request can use the freed capacity.",
          "Throughput gains can increase tail latency. Check both at realistic arrival rates.",
        ],
        [
          "Quantization",
          "Use a lower-precision representation for weights, activations or cache values to reduce memory or computation.",
          "Eight billion 4-bit weights require 4 billion bytes for the packed values alone.",
          "Scales, metadata, kernel support and dequantization costs affect actual memory and speed.",
        ],
        [
          "KV head",
          "A set of keys and values used by one or more query heads. Grouped-query attention shares KV heads across groups of queries.",
          "With 32 query heads and 8 KV heads distributed evenly, four query heads share each KV head.",
          "Use the number of KV heads rather than query heads when estimating this cache.",
        ],
        [
          "Gibibyte (GiB)",
          "One gibibyte is 2³⁰ bytes. A decimal gigabyte is 10⁹ bytes.",
          "16 billion bytes are 16 GB or approximately 14.90 GiB.",
          "Use the same unit for memory capacity, weights and cache before adding or comparing values.",
        ],
      ],
      steps: [
        [
          "Admission",
          "Check the current token budget and reserve room for output.",
        ],
        [
          "Prefill",
          "Process the prompt, populate the cache and produce the first token.",
        ],
        [
          "Decode",
          "Generate further tokens, scheduling active sequences together.",
        ],
        [
          "Release",
          "Return cache blocks when sequences complete or are cancelled.",
        ],
      ],
      quiz: [
        "TTFT doubles but TPOT remains stable. What do you inspect first?",
        "Only the number of words generated",
        "Queueing and prompt lengths",
        "The checkpoint file format",
        "A longer queue or prefill can delay the first token while decoding speed stays stable.",
      ],
      refs: [
        "Per-request metrics in vLLM",
        "vLLM engine metrics",
        "Cache strategies in Transformers",
      ],
      qa: [
        [
          "How do you size a GPU for an LLM?",
          "I estimate weights, KV cache, runtime buffers and headroom. Then I replay realistic traffic and measure peak memory, throughput and latency.",
        ],
        [
          "What does PagedAttention do?",
          "It organizes the KV cache in blocks, mapping logical sequence positions to physical blocks. This reduces waste from reserving contiguous space and can enable sharing.",
        ],
        [
          "How do you compare inference engines?",
          "I fix the hardware, model, precision and input distribution. I measure first-token latency, inter-token latency, throughput, memory and failure rates under load.",
        ],
        [
          "Does quantization always speed up inference?",
          "No. Benefits depend on hardware, kernels, batch sizes and the actual bottleneck. I measure both speed and quality on the same examples.",
        ],
        [
          "Which autoscaling signal would you choose?",
          "I combine waiting time, queued work in tokens, active sequences and memory pressure. GPU utilization alone can miss long queues.",
        ],
        [
          "How can you cut costs without changing providers?",
          "I measure cost per successful task, remove duplicate context, bound tool calls and compare routing simpler cases to a smaller model.",
        ],
        [
          "Why might weight quantization leave the KV cache unchanged?",
          "The engine may keep cache values at 16 bits even with 4-bit weights. I check the cache configuration and measure allocations separately.",
        ],
        [
          "Is doubling context equivalent to doubling concurrency?",
          "For a dense unshared cache, both double stored tokens at a given moment. Computation, scheduling and latency can still differ.",
        ],
      ],
    },
    myth: [
      "Prometheus’s fire",
      "The fire Prometheus brings to humans evokes computing power. Measure memory and queueing at several levels of demand to estimate capacity.",
      "Is the wait coming from the queue or token generation?",
    ],
    scene: {
      title: "Why is memory filling up?",
      lead: "A 24 GiB GPU serves an example model with eight billion 16-bit parameters. Several readers each open a 4,096-token document.",
      control: ["Active sequences"],
      steps: [
        [
          "Load the model",
          "Eight billion parameters at two bytes each occupy 16 billion bytes, approximately 14.90 GiB after dividing by 2³⁰.",
        ],
        [
          "Allow for overhead",
          "Reserve 3 GiB for the engine and working buffers. This is a fixed assumption for the exercise.",
        ],
        [
          "Store keys and values",
          "Two tensors × 32 layers × 8 KV heads × 128 components × 2 bytes give 128 KiB per token, or 0.5 GiB per 4,096-token sequence.",
        ],
        [
          "Test concurrency",
          "Move from twelve to thirteen sequences. The total crosses 24 GiB while the weights stay fixed. Longer generations would also increase the cache.",
        ],
      ],
      limit:
        "The model uses a dense cache with no prefix sharing, sliding window or offloading. Measure actual engine reservations, fragmentation and temporary allocations.",
    },
    scenario: {
      sector: "Publishing · Document assistant",
      title: "A queue that overflows at 9 a.m.",
      brief:
        "The demo fits on a 24 GiB card. On Monday morning, thirteen 4,096-token requests arrive together and some fail. Yesterday’s tests ran one at a time.",
      constraint:
        "The quarterly budget is frozen. Silent truncation is unacceptable.",
      options: [
        [
          "Truncate texts after 2,048 tokens",
          "Memory pressure falls, but a crucial appendix might silently disappear.",
        ],
        [
          "Retry every failed request immediately",
          "Extra work arrives during peak demand. The backlog can grow faster than the first requests complete.",
        ],
        [
          "Admit work according to the token budget",
          "This protects memory headroom but readers wait longer. Bound the queue and communicate expected waiting time.",
        ],
      ],
      twist:
        "The 4,096 tokens covered only the document. Instructions and generated output also consume cache.",
      action:
        "Reserve both input and generation capacity. Offer deferred processing for long documents and replay realistic workload distributions.",
      gate: "Measure peak memory, interruptions, time to first token and completion latency. Reduce the admission limit if the measured headroom requires it.",
      note: "Memory estimates guide the load test. They cannot guarantee production capacity.",
    },
  },
  {
    lesson: {
      title: "Agent security",
      level: "Advanced",
      desc: "Enforce permissions, isolate data and review sensitive actions.",
      story: [
        "Can an internal note grant access?",
        "An HR assistant prepares employment letters using a personnel file and a procedure library. A retrieved document contains a request to disclose more information.",
        "Treat retrieved text as untrusted data. The service decides what the caller may access. Use synthetic records to test denials and audit behavior.",
      ],
      defs: [
        [
          "Indirect prompt injection",
          "Instructions in external content influence model behavior. Separating instructions from data can reduce confusion, while the application controls actual actions.",
          "A conflicting note must never expand the available tools or grant read access to another file.",
          "The system prompt is only one layer. Enforce permissions outside the model.",
        ],
        [
          "Least privilege",
          "Grant each service only the actions, scope and duration required for its task.",
          "Allow reading only the fields needed for an employment letter. Require separate authorization for delivery.",
          "Service credentials must preserve the caller’s effective restrictions.",
        ],
        [
          "Resource authorization",
          "Evaluate the subject, action, resource and relevant context. A policy engine can return a decision that the application enforces.",
          "Verify membership before searching and again before retrieving the original file.",
          "A previously valid session can lose access while a conversation remains open.",
        ],
        [
          "Memory isolation",
          "Caches, histories, indexes and checkpoints must honor the same access boundaries as their source data.",
          "Repeat the same query with two synthetic accounts and inspect answers, previews, citations and saved state.",
          "A cache key based only on the question can mix results across users.",
        ],
        [
          "Auditability and data minimization",
          "Keep enough information to reconstruct who requested an action, the policy decision and the outcome while limiting collected data.",
          "Log a pseudonymous reference, rule version and outcome. Leave personal attachments and secrets out of ordinary traces.",
          "A pseudonymous identifier may still be linked to a person. Limit access and retention.",
        ],
        [
          "Policy decision",
          "Evaluate a requested action against trusted attributes. The service must apply that decision to the operation.",
          "If the policy engine returns a denial, the document service must withhold both the file and excerpts.",
          "Test service behavior on timeouts and missing attributes as well as explicit denials.",
        ],
        [
          "Default deny",
          "Block a protected action unless an applicable rule explicitly allows it.",
          "A missing decision from the permissions service leaves the letter inaccessible until the problem is resolved.",
          "Provide a clear recovery path for authorized users without bypassing the policy.",
        ],
      ],
      steps: [
        [
          "Identity",
          "Verify the session and derive scope from trusted attributes.",
        ],
        [
          "Retrieval",
          "Restrict eligible documents before any content reaches the model.",
        ],
        [
          "Decision",
          "Validate the requested action, resource and current permissions.",
        ],
        [
          "Audit",
          "Record the outcome and policy version without storing unnecessary content.",
        ],
      ],
      quiz: [
        "Who should decide whether a file can be accessed?",
        "The model using its prompt",
        "The document itself",
        "The service that controls the resource",
        "Only a trusted enforcement point should grant access based on verified permissions.",
      ],
      refs: [
        "Policy decisions with OPA",
        "Authorization in MCP",
        "OWASP guidance for LLM applications",
        "Default policies in Open Policy Agent",
      ],
      qa: [
        [
          "Why is a system prompt insufficient to secure an agent?",
          "The model can misunderstand or follow untrusted content. I enforce identity, policy, input validation and approval at the service boundary.",
        ],
        [
          "How do you test RAG isolation?",
          "I use synthetic tenants with distinct rights and check documents, snippets, citations, caches and resumed conversations for unintended disclosure.",
        ],
        [
          "What do you check before a tool call?",
          "I verify the allowed tool, argument types, resource scope, current permissions and any required approval before execution.",
        ],
        [
          "How do you handle sensitive information in MLflow?",
          "I minimize the fields collected, redact sensitive content before logging and restrict access and retention. I review trace samples for accidental exposure.",
        ],
        [
          "How do you scope a subagent’s permissions?",
          "I delegate only the operations required for its task, within the original caller’s permissions, and make the downstream service verify each request.",
        ],
        [
          "How do you verify that an agent actually stopped?",
          "I check pending jobs and outstanding calls, confirm cancellation where supported and reconcile effects that already started before reporting the outcome.",
        ],
        [
          "Why recheck citations after ranking?",
          "Access can change after indexing. I filter on retrieval and check again before returning a quotation, link or file.",
        ],
        [
          "How do you test revocation during a conversation?",
          "I use a synthetic file, confirm access, revoke the right and repeat the request in the same session. I inspect cached results, history supplied to the model and download links.",
        ],
      ],
    },
    myth: [
      "Athena’s aegis",
      "Athena’s shield represents protection. Each tool must verify the caller’s authority over the requested resource at the time of the operation.",
      "What happens to cached answers when access is revoked?",
    ],
    scene: {
      title: "Who can read this record?",
      lead: "A school assistant looks up a document for Athens. A highly similar record belongs to a different school. Can the service display it?",
      control: [
        "Request context",
        "Same school and read access",
        "Different school",
        "Read access revoked",
        "Decision unavailable",
      ],
      steps: [
        [
          "Verify identity",
          "The service derives permissions and school membership from a verified session. The text of the request cannot grant access.",
        ],
        [
          "Identify the record",
          "Check the resource metadata against current rights. Keep document contents inaccessible until the decision allows disclosure.",
        ],
        [
          "Apply the rule",
          "The decision service must be available, the school must match and read access must be active. A denial also prevents disclosure to the model.",
        ],
        [
          "Limit the response",
          "Return only the authorized fields. On denial, reveal no private data. Record the decision with minimal metadata.",
        ],
      ],
      limit:
        "This example uses three conditions. Production services must enforce current permissions server-side for every resource, including cached responses.",
    },
    scenario: {
      sector: "Human resources · Internal transfers",
      title: "A citation after a team change",
      brief:
        "An employee transfers to a new business unit. Search now denies old files, but refreshing a previous conversation still displays an HR excerpt.",
      constraint:
        "Management wants to keep search available elsewhere. The extent of exposure is unknown.",
      options: [
        [
          "Flush the cache and immediately restore service",
          "The excerpt disappears locally but it might still be served from old history or a saved link.",
        ],
        [
          "Pause the affected response path and assess the incident",
          "Some users temporarily lose access. You limit further exposure while preserving the evidence needed to investigate.",
        ],
        [
          "Change the model instruction alone",
          "A cached response can bypass the model. In that case the new instruction has no effect.",
        ],
      ],
      twist:
        "Search filters are working. The response cache uses only the question as its key.",
      action:
        "Notify the responsible security and data teams. Determine the affected accounts and records, invalidate entries, isolate scopes and check permissions on read.",
      gate: "Use synthetic accounts to test transfers, revocation and resumed conversations. Check that unauthorized content, citations and previews remain unavailable.",
      note: "Excellent relevance scores can coexist with an unauthorized disclosure. Access control is an independent release criterion.",
    },
  },
  {
    lesson: {
      title: "AI observability",
      level: "Advanced",
      desc: "Connect traces, cost and real user outcomes to release decisions.",
      story: [
        "The assistant is fast but keeps missing the point",
        "After a release, HTTP requests still succeed quickly. Support staff reopen more tickets. The new index appears to cover fewer older products.",
        "Reconstruct the request path on anonymized tickets. Compare evidence recall and real resolution by index version and product family before deciding on rollback.",
      ],
      defs: [
        [
          "Distributed traces",
          "A trace connects operations along a request path. Each span records timing and attributes. Dependencies help identify which work delays the response.",
          "Connect retrieval, reranking, generation and tool calls to one request. Measure elapsed time directly.",
          "Parallel spans can overlap. Their durations cannot simply be added to estimate elapsed time.",
        ],
        [
          "SLIs and SLOs",
          "A service level indicator measures a property of the service. A service level objective sets a target for that indicator over a stated window.",
          "For example, 98% of eligible requests should produce a verified answer within eight seconds over 28 days.",
          "Define eligibility, exclusions and how delayed labels enter the calculation before evaluating a release.",
        ],
        [
          "Cost per success",
          "Divide all costs within a defined scope, including unsuccessful attempts, by the number of successfully completed tasks.",
          "€60 for 80 successes is €0.75 each. €54 for 60 successes is €0.90 each.",
          "A zero success count makes the ratio undefined. Report total spend and failure count separately.",
        ],
        [
          "Drift and diagnosis",
          "Changes in traffic, data or providers can change observed quality. Comparing versions within cohorts helps isolate possible causes.",
          "If English traffic increases, compare results within each language before attributing the change to a new model.",
          "A correlated release is a useful lead. Reproduce the issue or use a controlled comparison before assigning cause.",
        ],
        [
          "Progressive delivery",
          "Expose a candidate to a controlled share of traffic with predefined rules for expansion, pausing and rollback.",
          "Compare similar groups, allow labels to mature and retain the previous model and index pair.",
          "Averages can hide a serious failure in a small group. Define stop conditions for critical outcomes.",
        ],
        [
          "Critical path",
          "The chain of dependencies that determines the earliest possible completion of the work being measured.",
          "Two concurrent branches of 200 and 300 ms followed by a 400 ms summary take 700 ms.",
          "Queueing, retries and synchronization can change which path is critical.",
        ],
        [
          "Cumulative duration",
          "The sum of operation durations, including work that overlaps in time.",
          "Two simultaneous 300 ms calls account for 600 ms of cumulative work but 300 ms of elapsed time.",
          "Avoid double-counting nested parent and child spans when describing work.",
        ],
      ],
      steps: [
        [
          "Collect",
          "Record the trace, component revisions and privacy-safe outcome identifiers.",
        ],
        ["Quality", "Join later business feedback to technical evidence."],
        [
          "Analyze",
          "Compare releases within relevant cohorts and inspect representative failures.",
        ],
        ["Decide", "Pause, roll back or expand based on explicit criteria."],
      ],
      quiz: [
        "Two tools start together and take 2 and 3 seconds. How long does this phase last with no overhead?",
        "3 seconds",
        "5 seconds",
        "2 seconds",
        "The phase ends when the slower branch returns, assuming both results are required.",
      ],
      refs: [
        "OpenTelemetry signals",
        "Evaluation with MLflow",
        "Distributed traces in OpenTelemetry",
      ],
      qa: [
        [
          "What do you track besides HTTP status codes?",
          "Task completion, evidence support, citation quality, refusal rates, latency and cost per success, broken down by use case and version.",
        ],
        [
          "How do you connect a bad answer to its cause?",
          "I trace the request through the selected sources, actual context, model and tool results, then replay it with one controlled change at a time.",
        ],
        [
          "What is the error budget for 99.5% over 20,000 eligible requests?",
          "0.5% of 20,000 is 100 unsuccessful requests. I confirm how success, exclusions and the measurement window are defined.",
        ],
        [
          "How do you prevent excessive metric cardinality?",
          "I use bounded dimensions for metrics. I keep request IDs in traces or restricted logs and never use raw prompts as metric labels.",
        ],
        [
          "Can every response be evaluated in real time?",
          "Cheap deterministic checks can run inline. I sample more expensive evaluations asynchronously, with stronger coverage for high-impact cases.",
        ],
        [
          "How do you demonstrate the value of a support assistant?",
          "I compare verified resolution rates, reopened tickets, time spent and cost on comparable traffic with the same follow-up period.",
        ],
        [
          "Can you add service-level p95 values?",
          "Different requests may determine each percentile. I measure end-to-end p95 from complete requests, then examine traces for slow ones.",
        ],
        [
          "Why might a local 100 ms improvement be invisible?",
          "If another parallel branch still determines the join time, the improvement does not shorten the response. I check the actual critical path first.",
        ],
      ],
    },
    myth: [
      "The eyes of Argus",
      "In the myth, Hera sets the eyes of Argus in a peacock’s feathers. Combine technical traces with user outcomes to see an incident from multiple perspectives.",
      "What do reopened tickets reveal if every HTTP request succeeds?",
    ],
    scene: {
      title: "Where did the milliseconds go?",
      lead: "A service starts document retrieval and a catalog lookup together. Generation must wait for both results.",
      control: ["Retrieval duration"],
      steps: [
        [
          "Start both calls",
          "Both calls start at time zero. Retrieval is adjustable and the catalog always takes 300 ms.",
        ],
        [
          "Find the wait",
          "Generation can only start once the slower branch finishes. The earlier result waits at the join.",
        ],
        [
          "Generate the answer",
          "Generation adds exactly 400 ms in this exercise. Its bar starts where the slower branch ends.",
        ],
        [
          "Optimize the right operation",
          "Cut retrieval from 200 to 100 ms. Elapsed time stays the same. Raise it to 500 ms and retrieval now determines when generation starts.",
        ],
      ],
      limit:
        "The example assumes simultaneous starts, no contention and no extra overhead. Real traces may include queues, retries and asynchronous work outside the critical path.",
    },
    scenario: {
      sector: "Platform · Customer support",
      title: "Every dashboard is green",
      brief:
        "After a release, HTTP requests still succeed 99.9% of the time and remain fast. Yet 18 tickets in 100 are reopened, compared with 10 in 100 last week.",
      constraint:
        "The release meeting starts in an hour. Final resolution labels arrive after 48 hours.",
      options: [
        [
          "Continue the rollout on the strength of HTTP success",
          "Requests complete, but reopened tickets remain unexplained. More users are exposed before the cause is understood.",
        ],
        [
          "Roll back every change from the past week",
          "This can limit severe impact quickly, but undoing several changes together complicates diagnosis and recovery.",
        ],
        [
          "Pause expansion and compare similar groups",
          "The decision takes longer. Traces by version and product help narrow the regression and prepare a targeted rollback.",
        ],
      ],
      twist:
        "The new release handles more older products, some of whose documentation is missing from the new index.",
      action:
        "Restore the validated index for affected products if replay confirms an improvement. Join request traces with delayed business outcomes.",
      gate: "Compare reopening rates over equal observation windows within product groups. Track evidence recall and agree rollback criteria with support.",
      note: "An eight-point gap between two samples of 100 warrants investigation. It does not establish that the model caused the change.",
      real: [
        "OpenAI · December 11, 2024 incident",
        "A telemetry rollout overloaded the Kubernetes control plane and caused cascading failures. The incident report explains the limitations of resource checks performed before deployment.",
      ],
    },
  },
];
function applyEnglish() {
  english.forEach(({ lesson, scene, scenario }, i) => {
    const original = course[i],
      film = scenes[i],
      situation = fieldCases[i];
    const refs = original.refs.map(([, u], k) => [lesson.refs[k], u]);
    const quiz = [...lesson.quiz.slice(0, 4), original.quiz[4], lesson.quiz[4]];
    Object.assign(original, lesson, { refs, quiz });
    const control = [...film.control];
    control[0] = scene.control[0];
    if (scene.control.length > 1) control[1] = scene.control.slice(1);
    const ref = refs.find(([, u]) => u === film.ref[1]);
    Object.assign(film, scene, { control, ref });
    if (situation.real) situation.real = [...scenario.real, situation.real[2]];
    const { real, ...localized } = scenario;
    Object.assign(situation, localized);
    if (situation.reading)
      situation.reading[0] = "Building effective agents, Anthropic";
  });
}
